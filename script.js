// Функція для додавання нового завдання
function addTask() {
    // 1. Отримати значення з поля вводу
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();
    
    // 2. Перевірити, чи поле не порожнє
    if (taskText === '') {
        alert('Будь ласка, введіть текст завдання!');
        return;
    }
    
    // 3. Створити новий елемент списку (li) з текстом завдання
    const taskList = document.getElementById('taskList');
    const newTask = document.createElement('li');
    
    // Створити контейнер для тексту завдання
    const taskTextSpan = document.createElement('span');
    taskTextSpan.textContent = taskText;
    taskTextSpan.className = 'task-text';
    
    // Створити контейнер для кнопок
    const buttonContainer = document.createElement('div');
    buttonContainer.className = 'button-container';
    
    // 4. Додати кнопку Complete (відмітка як виконане)
    const completeBtn = document.createElement('button');
    completeBtn.innerHTML = '✓';
    completeBtn.className = 'complete-btn';
    completeBtn.onclick = function() {
        toggleComplete(taskTextSpan);
    };
    
    // 4. Додати кнопку Remove (видалення завдання)
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.className = 'remove-btn';
    removeBtn.onclick = function() {
        removeTask(newTask);
    };
    
    // Додати кнопки до контейнера
    buttonContainer.appendChild(completeBtn);
    buttonContainer.appendChild(removeBtn);
    
    // Додати текст та кнопки до елемента списку
    newTask.appendChild(taskTextSpan);
    newTask.appendChild(buttonContainer);
    
    // 5. Додати новий елемент до списку завдань
    taskList.appendChild(newTask);
    
    // 6. Очистити поле вводу
    taskInput.value = '';
    taskInput.focus();
}

// Функція для відмітки завдання як виконаного
function toggleComplete(taskTextElement) {
    taskTextElement.classList.toggle('completed');
}

// Функція для видалення завдання
function removeTask(taskElement) {
    taskElement.remove();
}

// Функція для обробки натискання клавіші Enter
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        addTask();
    }
}