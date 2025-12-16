import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./criteriaClassification.component').then(m => m.CriteriaClassification),
    children: [
      {
        path: '',
        redirectTo: 'criteriaclassificationquery',
        pathMatch: 'full'
      },
      {
        path: 'criteriaclassificationquery',
        loadComponent: () => import('./criteriaClassificationQuery/criteriaClassificationQuery.component').then(m => m.CriteriaClassificationQuery)
      },
      {
        path: 'criteriaclassificationlist',
        loadComponent: () => import('./criteriaClassificationList/criteriaClassificationList.component').then(m => m.CriteriaClassificationList)
      },
      {
        path: 'criteriaclassificationformview',
        loadComponent: () => import('./criteriaClassificationFormView/criteriaClassificationFormView.component').then(m => m.CriteriaClassificationFormView)
      }
    ]
  }
];

export const CriteriaClassificationRoutes = applyUnsavedChangesGuard(routes);
