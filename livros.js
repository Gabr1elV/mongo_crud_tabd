import { ObjectId } from "mongodb";
import { connect } from "./db.js";


export async function createBook(data) {
  const db = await connect();

  const livro = {
    titulo: data.titulo,
    autor: data.autor,
    autorId: new ObjectId(data.autorId),
    anoPublicacao: data.anoPublicacao,
    genero: data.genero,
    isbn: data.isbn
  };

  // isbn único
  const exists = await db.collection("livros").findOne({ isbn: data.isbn });
  if (exists) throw new Error("ISBN já existe!");

  // inserir livro
  const result = await db.collection("livros").insertOne(livro);

  // adicionar referência ao autor
  await db.collection("autores").updateOne(
    { _id: livro.autorId },
    { $push: { livros: result.insertedId } }
  );

  return result;
}

export async function getBook(id) {
  const db = await connect();
  return db.collection("livros").findOne({ _id: new ObjectId(id) });
}

export async function updateBook(id, data) {
  const db = await connect();
  return db.collection("livros").updateOne(
    { _id: new ObjectId(id) },
    { $set: data }
  );
}

export async function deleteBook(id) {
  const db = await connect();

  const livro = await getBook(id);

  // remover referência no autor
  await db.collection("autores").updateOne(
    { _id: livro.autorId },
    { $pull: { livros: livro._id } }
  );

  return db.collection("livros").deleteOne({ _id: livro._id });
}

export async function listBooks(page = 1) {
  const db = await connect();
  const limit = 5;
  return db
    .collection("livros")
    .find()
    .skip((page - 1) * limit)
    .limit(limit)
    .toArray();
}

export async function searchBooks(q) {
  const db = await connect();
  return db.collection("livros").find({
    $or: [
      { titulo: { $regex: q, $options: "i" } },
      { autor: { $regex: q, $options: "i" } }
    ]
  }).toArray();
}
