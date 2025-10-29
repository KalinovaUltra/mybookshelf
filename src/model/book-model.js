import { books } from "../mock/books.js";
import {generateID} from '../utils.js'

export default class BookModel{
    #boardbooks = books;
    #observers = [];
    getBooks(){
        return this.#boardbooks;
    }

    addBook(bookData){
        const newBook = {
            name: bookData.name,
            author: bookData.author,
            genre: bookData.genre,
            id: generateID(),
        };
        this.#boardbooks.push(newBook);
        this._notifyObservers();
        return newBook;
    }

    deleteBook(bookId) {
    this.#boardbooks = this.#boardbooks.filter(book => book.id !== bookId);
    this._notifyObservers(); // уведомляем об изменении
}

    addObserver(observer){
        this.#observers.push(observer);
    }

    removeObserver(observer){
        this.#observers = this.#observers.filter((obs) => obs !== observer);
    }

    _notifyObservers(){
        this.#observers.forEach((observer) => observer());
    }

    
}