import { createElement } from '../framework/render.js';


function createContainerComponentTemplate() {
    return (
        `<h1>Моя книжная полка</h1>`
      );
}


export default class ContainerComponent {
  getTemplate() {
    return createContainerComponentTemplate();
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
