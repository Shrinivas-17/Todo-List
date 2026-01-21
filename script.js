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

    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-btn');

    // Events
    checkbox.addEventListener('change', () => {
        li.classList.toggle('completed', checkbox.checked);
        updateProgress();
    });

    deleteBtn.addEventListener('click', () => {
        li.remove();
        updateProgress();
    });

    editBtn.addEventListener('click', () => {
        if (editBtn.textContent === "✎") {
            // Switch to edit mode
            const input = document.createElement('input');
            input.type = 'text';
            input.classList.add('edit-input');
            input.value = span.textContent;

            li.replaceChild(input, span);
            input.focus();

            editBtn.textContent = "✓";
        } else {
            // Save changes
            const input = li.querySelector('.edit-input');
            if (input && input.value.trim()) {
                span.textContent = input.value.trim();
            }
            li.replaceChild(span, input);
            editBtn.textContent = "✎";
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