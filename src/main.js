import BookFilterComponent from './view/book-filter-component.js';
import {render, RenderPosition} from '../src/framework/render.js';
import BookFormComponent from './view/book-form-component.js';
import BookListComponent from './view/book-list-component.js';
import ContainerComponent from './view/container-component.js';
import BookModel from './model/book-model.js';
import ButtonDelComponent from './view/button-del-component.js';

const bookfilter= document.querySelector('.book-filter');
const bookform= document.querySelector('.book-form');
const booklist= document.querySelector('.book-list');
const container= document.querySelector('.container');
//const buttondel= document.querySelector('.book-list');


const bookListComponent = new BookListComponent();
const bookModel = bookListComponent.model;
const bookformComponent = new BookFormComponent({
    onClick: handleNewBookButtonClick
});

render(new BookFilterComponent(), bookfilter, RenderPosition.BEFOREBEGIN);
render(bookformComponent, bookform, RenderPosition.BEFOREBEGIN);
render(bookListComponent, booklist, RenderPosition.BEFOREBEGIN);
render(new ContainerComponent(), container, RenderPosition.BEFOREBEGIN);
//render(new ButtonDelComponent(), buttondel, RenderPosition.BEFOREBEGIN);

/*function handleNewBookButtonClick() {
    booksBoardPresenter.createBook();
}*/

function handleNewBookButtonClick() {
    // Получаем данные из формы
    const bookData = {
        name: document.getElementById('book-title').value,
        author: document.getElementById('book-author').value,
        genre: document.getElementById('book-genre').value
    };
    
    //console.log('Добавляем книгу:', bookData);
    bookModel.addBook(bookData);
    
}