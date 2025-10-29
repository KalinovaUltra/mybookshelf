import { createElement } from '../framework/render.js';
import BookModel from '../model/book-model.js';
import { Genre, GenreLabel } from '../const.js';
import ButtonDelComponent from './button-del-component.js';

function createBookListComponentTemplate(books) {
    const booksHtml = books.map(book => `
        <li>
            <h3>${book.name}</h3>
            <p>Автор: ${book.author}</p>
            <p>Жанр: ${GenreLabel[book.genre]}</p>
            <div class="button-container" data-book-id="${book.id}"></div>
            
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
    this.books = this.model.getBooks(); // получаем книги из модели
        this.model.addObserver(() => {
      this.books = this.model.getBooks();
      this.#updateView();
    });
  }

    getTemplate() {
        return createBookListComponentTemplate(this.books, this.#handleDeleteBook.bind(this));
    }

  getElement() {
    if (!this.element) {
      this.element = createElement(this.getTemplate());
      this.#renderDeleteButtons();
    }
    return this.element;
  }

    #updateView() {
    const oldElement = this.element;
    this.element = null;
    const newElement = this.getElement();
    
    if (oldElement && oldElement.parentElement) {
      oldElement.parentElement.replaceChild(newElement, oldElement);
    }
  }

    #renderDeleteButtons() {
        // Для каждой книги создаем и рендерим кнопку удаления
        this.books.forEach(book => {
            const container = this.element.querySelector(`[data-book-id="${book.id}"]`);
            if (container) {
                const buttonComponent = new ButtonDelComponent({
                    onClick: () => this.#handleDeleteBook(book.id)
                });
                container.appendChild(buttonComponent.getElement());
            }
        });
    }

    #handleDeleteBook(bookId) {
        //console.log('Удаляем книгу с id:', bookId);
        this.model.deleteBook(bookId);
    }

  removeElement() {
    this.element = null;
  }
}

