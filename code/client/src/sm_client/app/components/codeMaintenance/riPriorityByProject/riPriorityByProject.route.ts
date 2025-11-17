// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const riPriorityByProjectRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./riPriorityByProject.component').then(m => m.RiPriorityByProject),
    children: [
      {
        path: '',
        redirectTo: 'riprioritybyprojectquery',
        pathMatch: 'full'
      },
      {
        path: 'riprioritybyprojectquery',
        loadComponent: () => import('./riPriorityByProjectQuery/riPriorityByProjectQuery.component').then(m => m.RiPriorityByProjectQuery)
      },
      {
        path: 'riprioritybyprojectlist',
        loadComponent: () => import('./riPriorityByProjectList/riPriorityByProjectList.component').then(m => m.RiPriorityByProjectList)
      },
      {
        path: 'riprioritybyprojectformview',
        loadComponent: () => import('./riPriorityByProjectFormView/riPriorityByProjectFormView.component').then(m => m.RiPriorityByProjectFormView)
      }
    ]
  }
];
