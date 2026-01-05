const routes = [
  {
    path: '/',
    component: () => import('layouts/PublicLayout.vue'),
    children: [
      { path: '', component: () => import('pages/HomePage.vue') },
      { path: 'about', component: () => import('pages/AboutPage.vue') },
      { path: 'login', component: () => import('pages/LoginPage.vue') },
      { path: 'register', component: () => import('pages/RegisterPage.vue') },
      { path: 'blog', component: () => import('pages/BlogPage.vue') },
      { path: 'blog/:id', component: () => import('pages/BlogDetailPage.vue') },
      { path: 'events', component: () => import('pages/EventsPage.vue') },
      { path: 'events/:id', component: () => import('pages/EventDetailPage.vue') },
      { path: 'services', component: () => import('pages/ServicesPage.vue') },
      { path: 'contact', component: () => import('pages/ContactPage.vue') },
    ]
  },
  {
    path: '/admin',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: 'dashboard', component: () => import('pages/IndexPage.vue') }, // Dashboard
      { path: 'personal', component: () => import('pages/PersonalDetails.vue') },
      { path: 'expenses', component: () => import('pages/Expenses.vue') },
      { path: 'blogs', component: () => import('pages/admin/ManageBlogs.vue') },
      { path: 'events', component: () => import('pages/admin/ManageEvents.vue') }
    ]
  },
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  }
]

export default routes
