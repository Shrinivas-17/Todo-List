const taskInput = document.getElementById('task-input');
const addBtn    = document.getElementById('add-btn');
const taskList  = document.getElementById('task-list');
const progress  = document.querySelector('.progress');

function updateProgress() {
    const total = document.querySelectorAll('.task-item').length;
    const done  = document.querySelectorAll('.task-item.completed').length;
    const percent = total === 0 ? 0 : (done / total) * 100;
    progress.style.width = percent + '%';
}

function createTask(text) {
    const li = document.createElement('li');
    li.classList.add('task-item');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.classList.add('complete');

    const span = document.createElement('span');
    span.classList.add('task-text');
    span.textContent = text;

    const editBtn = document.createElement('button');
    editBtn.classList.add('edit-btn');
    editBtn.textContent = '✎';
    editBtn.dataset.mode = 'edit';

    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-btn');
    deleteBtn.textContent = '🗑';

    // Complete checkbox
    checkbox.addEventListener('change', () => {
        li.classList.toggle('completed', checkbox.checked);
        updateProgress();
    });

    // Delete task
    deleteBtn.addEventListener('click', () => {
        li.remove();
        updateProgress();
    });

    // Edit / Save
    editBtn.addEventListener('click', () => {
        if (editBtn.dataset.mode === 'edit') {
            // Switch to edit mode
            const input = document.createElement('input');
            input.type = 'text';
            input.classList.add('edit-input');
            input.value = span.textContent;

            li.replaceChild(input, span);
            input.focus();
            input.select();

            editBtn.textContent = '✓';
            editBtn.dataset.mode = 'save';
        } 
        else {
            // Save edited text
            const input = li.querySelector('.edit-input');
            if (input) {
                const newText = input.value.trim();
                if (newText) {
                    span.textContent = newText;
                }
                li.replaceChild(span, input);
            }

            editBtn.textContent = '✎';
            editBtn.dataset.mode = 'edit';
        }
    });

    li.append(checkbox, span, editBtn, deleteBtn);
    taskList.appendChild(li);
    updateProgress();
}

function addTask() {
    const text = taskInput.value.trim();
    if (text) {
        createTask(text);
        taskInput.value = '';
    }
}

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', e => {
    if (e.key === 'Enter') addTask();
});