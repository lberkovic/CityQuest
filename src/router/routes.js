const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('@/pages/HomePage.vue') },
      { path: 'prijava', component: () => import('@/pages/PrijavaPage.vue') },
      { path: 'registracija', component: () => import('@/pages/RegistracijaPage.vue') },
      { path: 'gradovi', component: () => import('@/pages/GradoviPage.vue') },
      { path: 'rute', component: () => import('@/pages/RutePage.vue') },
      { path: 'nagrade', component: () => import('@/pages/NagradePage.vue') },
      { path: 'partneri', component: () => import('@/pages/PartneriPage.vue') },
      { path: 'ljestvica', component: () => import('@/pages/LjestvicaPage.vue') },
      { path: 'o-nama', component: () => import('@/pages/ONamaPage.vue') },
      { path: 'profil', component: () => import('@/pages/ProfilPage.vue') },
      { path: 'moja-postignuca', component: () => import('@/pages/MojaPostignucaPage.vue') },
      { path: 'moje-rute', component: () => import('@/pages/MojeRutePage.vue') },
      { path: 'moje-nagrade', component: () => import('@/pages/MojeNagradePage.vue') },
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
