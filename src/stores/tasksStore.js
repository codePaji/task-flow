import { defineStore } from 'pinia'; export const useTasksStore = defineStore('tasks', { state: () => ({ tasks: [] }), actions: { fetchTasks() { this.tasks = [{ id: 1, title: 'Sprint planning' }]; } } });

// Priority filter
