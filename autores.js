import { ObjectId } from "mongodb";
import { connect } from "./db.js";


export async function createAuthor(data) {
  const db = await connect();
  return db.collection("autores").insertOne({
    nome: data.nome,
    dataNascimento: data.dataNascimento,
    nacionalidade: data.nacionalidade,
    livros: []
  });
 
}

export async function getAuthor(id) {
  const db = await connect();
  return db.collection("autores").findOne({ _id: new ObjectId(id) });
}

export async function updateAuthor(id, data) {
  const db = await connect();
  return db.collection("autores").updateOne(
    { _id: new ObjectId(id) },
    { $set: data }
  );
}

export async function deleteAuthor(id) {
  const db = await connect();

  // pegar livros do autor
  const autor = await getAuthor(id);

  // deletar livros associados
  await db.collection("livros").deleteMany({ autorId: new ObjectId(id) });

  // deletar autor
  return db.collection("autores").deleteOne({ _id: new ObjectId(id) });
}

export async function listAuthors(page = 1) {
  const db = await connect();
  const limit = 5;
  return db
    .collection("autores")
    .find()
    .skip((page - 1) * limit)
    .limit(limit)
    .toArray();
}


