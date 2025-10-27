
import BookFilterComponent from '../src/view/book-filter.js';
import {render, RenderPosition} from '../src/framework/render.js';
import BookFormComponent from './view/book-form-component.js';
import BookListComponent from './view/book-list.js';
import ContainerComponent from './view/container-component.js';

export default class TaskBoardPresenter{
    #boardContainer = null;
    #taskModel = null;
    #boardComponent = new BoardComponent();
    #boardTasks = [];
    
    constructor ({boardContainer, taskModel}){
        this.#boardContainer = boardContainer;
        this.#taskModel = taskModel;
    }
    
}