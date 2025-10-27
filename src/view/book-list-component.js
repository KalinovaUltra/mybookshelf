import { createElement } from '../framework/render.js';
import BookModel from '../model/book-model.js';
function createBookListComponentTemplate(books) {
    const booksHtml = books.map(book => `
        <li>
            <h3>${book.name}</h3>
            <p>Автор: ${book.author}</p>
            <p>Жанр: ${book.genre}</p>  
        </li>
    `).join('');

    return `
        <div>
            <h2>Книги</h2>
            <ul id="book-list"> 
                ${booksHtml}
            </ul>
        </div>`;
}


export default class BookListComponent {
  constructor() {
    this.model = new BookModel();
    this.book = this.model.getBooks(); // получаем книги из модели
  }

  getTemplate() {
    return createBookListComponentTemplate(this.book);
  }

  getElement() {
    if (!this.element) {
      this.element = createElement(this.getTemplate());
    }


    return this.element;
  }


  removeElement() {
    this.element = null;
  }
}