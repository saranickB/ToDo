import { ToDo } from './todo.js';

const toDoItem = new ToDo();

const addButton = document.querySelector('#addButton');
const defaultProject = document.querySelector('.default');
const body = document.querySelector('.list');

export function addToProject() {
    addButton.addEventListener('click', () => {
        toDoItem.addToList(defaultProject, body);
    });
}





