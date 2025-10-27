import BookFilterComponent from './view/book-filter-component.js';
import {render, RenderPosition} from '../src/framework/render.js';
import BookFormComponent from './view/book-form-component.js';
import BookListComponent from './view/book-list-component.js';
import ContainerComponent from './view/container-component.js';



const bookfilter= document.querySelector('.book-filter');
const bookform= document.querySelector('.book-form');
const booklist= document.querySelector('.book-list');
const container= document.querySelector('.container');


render(new BookFilterComponent(), bookfilter, RenderPosition.BEFOREBEGIN);
render(new BookFormComponent(), bookform, RenderPosition.BEFOREBEGIN);
render(new BookListComponent(), booklist, RenderPosition.BEFOREBEGIN);
render(new ContainerComponent(), container, RenderPosition.BEFOREBEGIN);