
        class TodoApp {
            constructor() {
                this.tasks = [];
                this.taskIdCounter = 1;
                this.initializeElements();
                this.bindEvents();
                this.updateStats();
                this.toggleEmptyState();
            }

            initializeElements() {
                this.taskInput = document.getElementById('task-input');
                this.addBtn = document.getElementById('add-btn');
                this.taskList = document.getElementById('task-list');
                this.emptyState = document.getElementById('empty-state');
                this.summaryBtn = document.getElementById('summary-btn');
                this.summaryText = document.getElementById('summary-text');
                this.totalTasksEl = document.getElementById('total-tasks');
                this.completedTasksEl = document.getElementById('completed-tasks');
                this.pendingTasksEl = document.getElementById('pending-tasks');
            }

            bindEvents() {
                this.addBtn.addEventListener('click', () => this.addTask());
                this.taskInput.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') this.addTask();
                });
                this.summaryBtn.addEventListener('click', () => this.generateSummary());
            }

            addTask() {
                const taskText = this.taskInput.value.trim();
                if (!taskText) return;

                const task = {
                    id: this.taskIdCounter++,
                    text: taskText,
                    completed: false,
                    createdAt: new Date()
                };

                this.tasks.push(task);
                this.renderTask(task);
                this.taskInput.value = '';
                this.updateStats();
                this.toggleEmptyState();
            }

            renderTask(task) {
                const taskElement = document.createElement('div');
                taskElement.className = `task-item ${task.completed ? 'completed' : ''}`;
                taskElement.dataset.id = task.id;

                taskElement.innerHTML = `
                    <div class="task-checkbox ${task.completed ? 'checked' : ''}" onclick="todoApp.toggleTask(${task.id})"></div>
                    <div class="task-text">${this.escapeHtml(task.text)}</div>
                    <button class="delete-btn" onclick="todoApp.deleteTask(${task.id})">Delete</button>
                `;

                this.taskList.appendChild(taskElement);
            }

            toggleTask(id) {
                const task = this.tasks.find(t => t.id === id);
                if (!task) return;

                task.completed = !task.completed;
                const taskElement = document.querySelector(`[data-id="${id}"]`);
                const checkbox = taskElement.querySelector('.task-checkbox');
                
                taskElement.classList.toggle('completed', task.completed);
                checkbox.classList.toggle('checked', task.completed);
                
                this.updateStats();
            }

            deleteTask(id) {
                const taskElement = document.querySelector(`[data-id="${id}"]`);
                taskElement.style.animation = 'slideOut 0.3s ease';
                
                setTimeout(() => {
                    this.tasks = this.tasks.filter(t => t.id !== id);
                    taskElement.remove();
                    this.updateStats();
                    this.toggleEmptyState();
                }, 300);
            }

            updateStats() {
                const total = this.tasks.length;
                const completed = this.tasks.filter(t => t.completed).length;
                const pending = total - completed;

                this.totalTasksEl.textContent = total;
                this.completedTasksEl.textContent = completed;
                this.pendingTasksEl.textContent = pending;
            }

            toggleEmptyState() {
                this.emptyState.style.display = this.tasks.length === 0 ? 'block' : 'none';
            }

            generateSummary() {
                if (this.tasks.length === 0) {
                    this.showSummary("You haven't added any tasks yet. Start by adding some tasks to track your productivity!");
                    return;
                }

                const completedTasks = this.tasks.filter(t => t.completed);
                const pendingTasks = this.tasks.filter(t => !t.completed);
                const total = this.tasks.length;
                const completed = completedTasks.length;

                let summary = `Today you completed ${completed}/${total} tasks. `;

                // Add completion rate feedback
                const completionRate = total > 0 ? (completed / total) * 100 : 0;
                if (completionRate === 100) {
                    summary += "🎉 Perfect day! You completed all your tasks! ";
                } else if (completionRate >= 75) {
                    summary += "💪 Great job! You're highly productive today! ";
                } else if (completionRate >= 50) {
                    summary += "👍 Good progress! You're getting things done! ";
                } else if (completionRate > 0) {
                    summary += "📈 You made some progress - keep going! ";
                } else {
                    summary += "🚀 Tomorrow is a fresh start - you've got this! ";
                }

                // Pick biggest win (randomly from completed tasks)
                if (completedTasks.length > 0) {
                    const biggestWin = completedTasks[Math.floor(Math.random() * completedTasks.length)];
                    summary += `Biggest win: ${biggestWin.text}. `;
                }

                // Pick tomorrow's focus (randomly from pending tasks)
                if (pendingTasks.length > 0) {
                    const tomorrowFocus = pendingTasks[Math.floor(Math.random() * pendingTasks.length)];
                    summary += `Tomorrow, focus on: ${tomorrowFocus.text}.`;
                } else if (completed === total && total > 0) {
                    summary += "Tomorrow, consider adding new goals to keep the momentum going!";
                }

                this.showSummary(summary);
            }

            showSummary(text) {
                this.summaryText.textContent = text;
                this.summaryText.style.display = 'block';
                
                // Scroll to summary
                this.summaryText.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'center' 
                });
            }

            escapeHtml(text) {
                const div = document.createElement('div');
                div.textContent = text;
                return div.innerHTML;
            }
        }

        // Initialize the app
        const todoApp = new TodoApp();
  