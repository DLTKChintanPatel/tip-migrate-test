import { Routes } from '@angular/router';

export const ChReportsRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./chReports.component').then(m => m.ChReports),
    children: [
      {
        path: '',
        redirectTo: 'chletter',
        pathMatch: 'full'
      },
      {
        path: 'chletter',
        loadComponent: () => import('./chLetter/chLetter.component').then(m => m.ChLetter)
      },
      {
        path: 'chlisting',
        loadComponent: () => import('./chListing/chListing.component').then(m => m.ChListing)
      },
      {
        path: 'chpareto',
        loadComponent: () => import('./chPareto/chPareto.component').then(m => m.ChPareto)
      },
      {
        path: 'chtocarelation',
        loadComponent: () => import('./chToCaRelation/chToCaRelation.component').then(m => m.ChToCaRelation)
      },
      {
        path: 'chtoncrelation',
        loadComponent: () => import('./chToNcRelation/chToNcRelation.component').then(m => m.ChToNcRelation)
      }
    ]
  }
];
