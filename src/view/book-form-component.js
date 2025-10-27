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
  getTemplate() {
    return createBookFormComponentTemplate();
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
