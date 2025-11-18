import { Routes } from '@angular/router';

export const CriteriaClassificationRoutes: Routes = [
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
