import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./project.component').then(m => m.Project),
    children: [
      {
        path: '',
        redirectTo: 'projectquery',
        pathMatch: 'full'
      },
      {
        path: 'projectquery',
        loadComponent: () => import('./projectQuery/projectQuery.component').then(m => m.ProjectQuery)
      },
      {
        path: 'projectlist',
        loadComponent: () => import('./projectList/projectList.component').then(m => m.ProjectList)
      },
      {
        path: 'projectformview',
        loadComponent: () => import('./projectFormView/projectFormView.component').then(m => m.ProjectFormView)
      }
    ]
  }
];

export const ProjectRoute = applyUnsavedChangesGuard(routes);
