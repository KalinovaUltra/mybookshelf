import { books } from "../mock/books.js";

export default class BookModel{
    #boardbooks = books;

    getBooks(){
        return this.#boardbooks;
    }
}