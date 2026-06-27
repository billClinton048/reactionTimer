import { createMemoryHistory, createRouter } from "vue-router";

import HomeView from "../pages/HomeView.vue";
import AboutView from "../pages/AboutView.vue";
import ReactionView from "../pages/ReactionView.vue";

const routes = [
  {
    path: "/",
    component: HomeView,
  },
  {
    path: "/about",
    component: AboutView,
  },
  {
    path: "/reaction",
    component: ReactionView,
  },
];

const router = createRouter({
  history: createMemoryHistory(),
  routes,
});

export default router;
