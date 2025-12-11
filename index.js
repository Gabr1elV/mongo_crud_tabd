import { client } from "./db.js";

import {
  createAuthor,
  getAuthor,
  updateAuthor,
  deleteAuthor,
  listAuthors
} from "./autores.js";

import {
  createBook,
  getBook,
  updateBook,
  deleteBook,
  listBooks,
  searchBooks
} from "./livros.js";

const [,, entity, action, ...params] = process.argv;

async function run() {
  try {
    if (entity === "autor") {
      if (action === "criar") {
        console.log(await createAuthor(JSON.parse(params[0])));
      }
      if (action === "ver") {
        console.log(await getAuthor(params[0]));
      }
      if (action === "atualizar") {
        console.log(await updateAuthor(params[0], JSON.parse(params[1])));
      }
      if (action === "deletar") {
        console.log(await deleteAuthor(params[0]));
      }
      if (action === "listar") {
        console.log(await listAuthors(Number(params[0] || 1)));
      }
    }

    if (entity === "livro") {
      if (action === "criar") {
        console.log(await createBook(JSON.parse(params[0])));
      }
      if (action === "ver") {
        console.log(await getBook(params[0]));
      }
      if (action === "atualizar") {
        console.log(await updateBook(params[0], JSON.parse(params[1])));
      }
      if (action === "deletar") {
        console.log(await deleteBook(params[0]));
      }
      if (action === "listar") {
        console.log(await listBooks(Number(params[0] || 1)));
      }
      if (action === "buscar") {
        console.log(await searchBooks(params[0]));
      }
    }
  } catch (err) {
    console.error("Erro:", err.message);
  } finally {
    await client.close();   // fechamento correto
    process.exit(0);        // encerra o programa
  }
}

run();
