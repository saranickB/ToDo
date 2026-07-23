export class ToDo {
    constructor({
        title,
        description,
        duedate,
        notes,
        priority,
        projectName,
        isChecked,
    } = {}) {
        this.title = title
        this.description = description
        this.duedate = duedate
        this.priority = priority
        this.notes = notes
        this.projectName = projectName
        this.checklist = isChecked
    }

    toDolist() {
        return `${this.title} ${this.description} ${this.duedate} ${this.priority} ${this.notes} ${this.projectName}, ${this.checklist}`
    }

    onAddClick() {
        console.log(this)

        let newList = document.createElement('div');
        newList.id = 'TodoItem';

        let newCheck = document.createElement("input");
        newCheck.type = "checkbox";
        newCheck.id = "titleNew";
        newList.appendChild(newCheck);

        let newItem = document.createElement('p');
        newItem.id = "titleNew";
        newItem.textContent = this.title;
        newList.appendChild(newItem);

        let moreInfo = document.createElement('button');
        moreInfo.type = 'button';
        moreInfo.id = 'more';
        moreInfo.textContent = 'More'
        newList.appendChild(moreInfo);

        newCheck.addEventListener('change', (e) => {
            if(e.target.checked){
                newList.removeChild(newCheck);
                newList.removeChild(newItem);
                newList.removeChild(moreInfo);
            }
        })

        moreInfo.addEventListener('click', (e) => {
            e.preventDefault();

            let dialogue = document.createElement('div');
            dialogue.id = 'details';

            let titleDetail = document.createElement('p');
            titleDetail.textContent = `Title: ${this.title}`;

            let descriptionDetail = document.createElement('p');
            descriptionDetail.textContent = `Description: ${this.description}`;

            let dueDateDetail = document.createElement('p');
            dueDateDetail.textContent = `Due date: ${this.duedate}`;

            let priorityDetail = document.createElement('p');
            priorityDetail.textContent = `Priority: ${this.priority}`;

            let noteDetail = document.createElement('p');
            noteDetail.textContent = `Note: ${this.notes}`;

            let projectNameDetail = document.createElement('p');
            projectNameDetail.textContent = `Project Name: ${this.projectName}`;

            let close = document.createElement('button');
            close.textContent = 'Close';

            dialogue.appendChild(titleDetail);
            dialogue.appendChild(descriptionDetail);
            dialogue.appendChild(dueDateDetail);
            dialogue.appendChild(priorityDetail);
            dialogue.appendChild(noteDetail);
            dialogue.appendChild(projectNameDetail);
            dialogue.appendChild(close);
            document.body.appendChild(dialogue);

            close.addEventListener('click', () => {
                document.body.removeChild(dialogue);
            })

        })
        return newList;
    }

    addToList(project, body) {
        const mainAdd = document.querySelector('#addButton');
        mainAdd.disabled = true;
        
        let list = document.createElement("div");
        list.id = 'listForm';

        let check = document.createElement("input");
        check.type = "checkbox";
        check.id = "title";
        list.appendChild(check);

        let listItem = document.createElement("form");
        listItem.id = 'Todoform';

        let titlepart = document.createElement('div');

        let titleLabel = document.createElement("label");
        titleLabel.id = "title";
        titleLabel.textContent = "title*: ";
        titleLabel.htmlFor = "title";
        titlepart.appendChild(titleLabel);

        let title = document.createElement("input");
        title.type = "text";
        title.id = "title";
        title.required = true;
        titlepart.appendChild(title);

        listItem.appendChild(titlepart);

        let descriptionPart = document.createElement('div');

        let descriptionLabel = document.createElement("label");
        descriptionLabel.id = "description";
        descriptionLabel.textContent = "description: ";
        descriptionLabel.htmlFor = "description"
        descriptionPart.appendChild(descriptionLabel);

        let description = document.createElement("input");
        description.type = "text";
        description.id = "description";
        descriptionPart.appendChild(description);

        listItem.appendChild(descriptionPart);

        let duedatePart = document.createElement("div");

        let duedateLabel = document.createElement("label");
        duedateLabel.id = "duedate";
        duedateLabel.textContent = "due date: ";
        duedateLabel.htmlFor = "duedate";
        duedatePart.appendChild(duedateLabel);

        let duedate = document.createElement("input");
        duedate.type = "date";
        duedate.id = "duedate";
        duedatePart.appendChild(duedate);

        listItem.appendChild(duedatePart);

        let priorityPart = document.createElement('div');

        let priorityLabel = document.createElement("label");
        priorityLabel.id = "priority";
        priorityLabel.textContent = "priority: ";
        priorityLabel.htmlFor = "priority";
        priorityPart.appendChild(priorityLabel);

        let priority = document.createElement("input");
        priority.type = "number";
        priority.id = "priority";
        priorityPart.appendChild(priority);

        listItem.appendChild(priorityPart);

        let notePart = document.createElement('div');

        let noteLabel = document.createElement("label");
        noteLabel.id = "note";
        noteLabel.textContent = "note: ";
        noteLabel.htmlFor = "note";
        notePart.appendChild(noteLabel);

        let notes = document.createElement("input");
        notes.type = "text";
        notes.id = "note;"
        notePart.appendChild(notes);

        listItem.appendChild(notePart);

        let projectPart = document.createElement('div');

        let projectNameLabel = document.createElement("label");
        projectNameLabel.id = "projectName";
        projectNameLabel.textContent = "project: ";
        projectNameLabel.htmlFor = "projectName";
        projectPart.appendChild(projectNameLabel);

        let projectName = document.createElement("input");
        projectName.type = "text";
        projectName.id = "projectName";
        projectPart.appendChild(projectName);

        listItem.appendChild(projectPart);

        let addButton = document.createElement("button");
        addButton.textContent = "Add";
        addButton.type = "submit"
        listItem.appendChild(addButton);

        list.appendChild(listItem);
        project.appendChild(list);

        addButton.addEventListener('click', (e) => {
            e.preventDefault();
            if (!title.value) {
                alert("Title is required!!");
            }
            else {
                project.removeChild(list);
                mainAdd.disabled = false;
                const todo = new ToDo({
                    title: title.value,
                    description: description.value,
                    duedate: duedate.value,
                    isChecked: check.checked,
                    notes: notes.value,
                    priority: priority.value,
                    projectName: projectName.value,
                })
                if (projectName.value != "") {
                    let newProject = document.createElement("div");
                    newProject.id = "newProject";

                    const projectTitle = document.createElement("h4");
                    projectTitle.id = "projectTitle";
                    projectTitle.textContent = projectName.value;
                    newProject.appendChild(projectTitle);

                    const newProjectContent = todo.onAddClick();
                    newProject.appendChild(newProjectContent);
                    body.appendChild(newProject);
                } else {
                    const newList = todo.onAddClick();
                    project.appendChild(newList);
                }
            }
        })
    }
}