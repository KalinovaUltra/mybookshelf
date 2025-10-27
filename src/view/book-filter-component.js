import { createElement } from '../framework/render.js';

function createBookFilterComponentTemplate() {
    return (
        `            <div><h2>Фильтровать</h2>
            <select id="genre-filter">
                <option value="all">Все</option>
                <option value="Fiction">Художественная</option>
                <option value="Science">Научная</option>
                <option value="Fantasy">Фантастика</option>
                <option value="Biography">Биография</option>
            </select></div>`
      );
}


export default class BookFilterComponent {
  getTemplate() {
    return createBookFilterComponentTemplate();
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