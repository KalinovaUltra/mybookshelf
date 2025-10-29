import BookFilterComponent from '../src/view/book-filter.js';
import {render, RenderPosition} from '../src/framework/render.js';
import BookFormComponent from './view/book-form-component.js';
import BookListComponent from './view/book-list.js';
import ContainerComponent from './view/container-component.js';

export default class BooksBoardPresenter{
    #boardContainer = null;
    #bookModel = null;
    #boardComponent = new BoardComponent();
    #booksBoard = [];
    
    constructor ({boardContainer, bookModel}){
        this.#boardContainer = boardContainer;
        this.#bookModel = bookModel;

        this.#bookModel.addObserver(this.#handleModelChange.bind(this));
    }
    
    createBook(){
        const bookName = document.querySelector('#book-list').value.trim();
        if (!bookName){
            return;
        }
        this.#bookModel.addBook(bookName);

        document.querySelector('#book-list').value = '';
    }

    #handleModelChange(){
        this.#clearBoard();
        //this.#renderBoard();
    }

    #clearBoard(){
        this.#boardComponent.element.innerHTML = '';
    }
}