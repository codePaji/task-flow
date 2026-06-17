import { createRouter, createWebHistory } from 'vue-router'; import KanbanBoard from '../views/KanbanBoard.vue'; export const router = createRouter({ history: createWebHistory(), routes: [{ path: '/', component: KanbanBoard }] });

// Route highlight
