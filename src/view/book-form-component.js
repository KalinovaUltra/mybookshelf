import { createElement } from '../framework/render.js';

function createBookFormComponentTemplate() {
    return (
        `
        <div>
        <h2>Добавить новую книгу</h2>
            <form id="book-form">
                <input type="text" id="book-title" placeholder="Название книги" required />
                <input type="text" id="book-author" placeholder="Автор" required />
                <select id="book-genre" required>
                    <option value="">Выбрать жанр</option>
                    <option value="Fiction">Художественная</option>
                    <option value="Science">Научная</option>
                    <option value="Fantasy">Фантастика</option>
                    <option value="Biography">Биография</option>
                </select>
                <button type="submit">Добавить книгу</button>
            </form></div>`
      );
}


export default class BookFormComponent {
    #handleClick=null;

    constructor({onClick}){
        //super();
        this.#handleClick = onClick;
        //this.element.addEventListener('submit', this.#clickHandler);
    }

  getTemplate() {
    return createBookFormComponentTemplate();
  }

  #clickHandler = (evt) => {
    evt.preventDefault();
    this.#handleClick();
  };

  getElement() {
    if (!this.element) {
      this.element = createElement(this.getTemplate());
      this.element.querySelector('#book-form').addEventListener('submit', this.#clickHandler.bind(this));
    }


    return this.element;
  }
  


  removeElement() {
    this.element = null;
  }
}