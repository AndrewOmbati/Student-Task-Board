class TaskBoard {
    constructor() {
        this.tasks = [];
        this.taskIdCounter = 1;
        this.storageKey = 'taskBoard_0660'; 
        this.init();
    }

    init() {
        this.loadTasks();
        this.bindEvents();
        this.renderTasks();
        this.announceToScreenReader('Task board loaded');
    }

    bindEvents() {

        const addBtn = document.getElementById('add-task-btn');
        addBtn.addEventListener('click', () => this.showTaskForm());

        const form = document.getElementById('task-form');
        form.addEventListener('submit', (e) => this.handleFormSubmit(e));

        const cancelBtn = document.getElementById('cancel-btn');
        cancelBtn.addEventListener('click', () => this.hideTaskForm());

        document.addEventListener('keydown', (e) => this.handleKeydown(e));

        window.addEventListener('beforeunload', () => this.saveTasks());
    }

    showTaskForm() {
        const form = document.getElementById('task-form');
        const titleInput = document.getElementById('task-title');
        
        form.setAttribute('aria-hidden', 'false');
        form.style.display = 'block';
        
        setTimeout(() => {
            titleInput.focus();
        }, 100);
        
        this.announceToScreenReader('Task form opened');
    }

    hideTaskForm() {
        const form = document.getElementById('task-form');
        const addBtn = document.getElementById('add-task-btn');
        
        form.setAttribute('aria-hidden', 'true');
        form.style.display = 'none';
        form.reset();
        
        addBtn.focus();
        
        this.announceToScreenReader('Task form closed');
    }

    handleFormSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const task = {
            id: this.taskIdCounter++,
            title: formData.get('title').trim(),
            priority: formData.get('priority'),
            completed: false,
            createdAt: new Date().toISOString()
        };

        if (task.title) {
            this.addTask(task);
            this.hideTaskForm();
            this.announceToScreenReader(`Task "${task.title}" added successfully`);
        }
    }

    addTask(task) {
        this.tasks.unshift(task);
        this.saveTasks();
        this.renderTasks();
    }

    completeTask(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            task.completed = !task.completed;
            this.saveTasks();
            this.renderTasks();
            
            const status = task.completed ? 'completed' : 'marked as incomplete';
            this.announceToScreenReader(`Task "${task.title}" ${status}`);
        }
    }

    deleteTask(taskId) {
        const taskIndex = this.tasks.findIndex(t => t.id === taskId);
        if (taskIndex !== -1) {
            const deletedTask = this.tasks[taskIndex];
            this.tasks.splice(taskIndex, 1);
            this.saveTasks();
            this.renderTasks();
            
            this.announceToScreenReader(`Task "${deletedTask.title}" deleted`);
        }
    }

    renderTasks() {
        const taskList = document.getElementById('task-list');
        
        if (this.tasks.length === 0) {
            taskList.innerHTML = `
                <li class="empty-state">
                    <p>No tasks yet. Click "Add Task" to get started!</p>
                </li>
            `;
            return;
        }

        taskList.innerHTML = this.tasks.map(task => `
            <li class="task-item ${task.completed ? 'completed' : ''}" 
                role="article" 
                aria-labelledby="task-title-${task.id}">
                
                <div class="task-item__header">
                    <h3 id="task-title-${task.id}" class="task-item__title">
                        ${this.escapeHtml(task.title)}
                    </h3>
                    <span class="task-item__priority priority-${task.priority}" 
                          aria-label="Priority: ${task.priority}">
                        ${task.priority}
                    </span>
                </div>
                
                <div class="task-item__meta">
                    <time datetime="${task.createdAt}" class="task-item__date">
                        Created: ${new Date(task.createdAt).toLocaleDateString()}
                    </time>
                </div>
                
                <div class="task-item__actions" role="group" 
                     aria-label="Actions for ${this.escapeHtml(task.title)}">
                    <button type="button" 
                            class="btn-complete" 
                            onclick="taskBoard.completeTask(${task.id})"
                            aria-label="${task.completed ? 'Mark as incomplete' : 'Mark as complete'}">
                        ${task.completed ? 'Undo' : 'Complete'}
                    </button>
                    <button type="button" 
                            class="btn-delete" 
                            onclick="taskBoard.deleteTask(${task.id})"
                            aria-label="Delete task">
                        Delete
                    </button>
                </div>
            </li>
        `).join('');
    }

    handleKeydown(e) {
        if (e.key === 'Escape') {
            const form = document.getElementById('task-form');
            if (form.getAttribute('aria-hidden') === 'false') {
                this.hideTaskForm();
            }
        }
    }

    saveTasks() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify(this.tasks));
        } catch (error) {
            console.error('Failed to save tasks:', error);
            this.announceToScreenReader('Failed to save tasks');
        }
    }

    loadTasks() {
        try {
            const stored = localStorage.getItem(this.storageKey);
            if (stored) {
                this.tasks = JSON.parse(stored);
                this.taskIdCounter = Math.max(...this.tasks.map(t => t.id), 0) + 1;
            }
        } catch (error) {
            console.error('Failed to load tasks:', error);
            this.tasks = [];
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        
        document.body.appendChild(announcement);
        
        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    }
}

const taskBoard = new TaskBoard();

if ('serviceWorker' in navigator) {
    window.addEventListener('load', async () => {
        try {
            const registration = await navigator.serviceWorker.register('/sw.js');
            console.log('SW registered: ', registration);
        } catch (registrationError) {
            console.log('SW registration failed: ', registrationError);
        }
    });
}
