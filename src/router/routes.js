const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('@/pages/HomePage.vue') },
      { path: 'prijava', component: () => import('@/pages/PrijavaPage.vue') },
      { path: 'registracija', component: () => import('@/pages/RegistracijaPage.vue') },
      { path: 'gradovi', component: () => import('@/pages/GradoviPage.vue') },
      { path: 'rute', component: () => import('@/pages/RutePage.vue'),
        meta: { requiresAuth: true } },
      { path: 'nagrade', component: () => import('@/pages/NagradePage.vue'),
        meta: { requiresAuth: true } },
      { path: 'partneri', component: () => import('@/pages/PartneriPage.vue'),
        meta: { requiresAuth: true } },
      { path: 'ljestvica', component: () => import('@/pages/LjestvicaPage.vue'),
        meta: { requiresAuth: true } },
      { path: 'o-nama', component: () => import('@/pages/ONamaPage.vue') },
      { path: 'profil', component: () => import('@/pages/ProfilPage.vue'),
        meta: { requiresAuth: true } },
      { path: 'moja-postignuca', component: () => import('@/pages/MojaPostignucaPage.vue'),
        meta: { requiresAuth: true } },
      { path: 'moje-rute', component: () => import('@/pages/MojeRutePage.vue'),
        meta: { requiresAuth: true } },
      { path: 'moje-nagrade', component: () => import('@/pages/MojeNagradePage.vue'),
        meta: { requiresAuth: true } },
    ]
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue')
  }
]

export default routes
