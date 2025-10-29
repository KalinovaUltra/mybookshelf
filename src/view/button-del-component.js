import { createElement } from '../framework/render.js';

function createButtonDelComponentTemplate() {
    return (
        `
             <button type="del">Удалить книгу</button>   
            `
      );
}


export default class ButtonDelComponent {
    #handleClick = null;

    constructor({ onClick }) {
        this.#handleClick = onClick;
    }
    
  getTemplate() {
    return createButtonDelComponentTemplate();
  }


    getElement() {
        if (!this.element) {
            this.element = createElement(this.getTemplate());
            // Добавляем обработчик клика
            this.element.addEventListener('click', () => {
                if (this.#handleClick) {
                    this.#handleClick();
                }
            });
        }
        return this.element;
    }


  removeElement() {
    this.element = null;
  }
}