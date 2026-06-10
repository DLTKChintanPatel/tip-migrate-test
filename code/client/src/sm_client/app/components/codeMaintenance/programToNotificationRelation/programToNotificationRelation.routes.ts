import { Routes } from '@angular/router';

export const ProgramToNotificationRelationRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./programToNotificationRelation.component').then(m => m.ProgramToNotificationRelationComponent),
    children: [
      {
        path: '',
        redirectTo: 'programtonotificationrelationquery',
        pathMatch: 'full'
      },

      // Program to Notification Relation Query
      {
        path: 'programtonotificationrelationquery',
        loadComponent: () => import('./programToNotificationRelationQuery/programToNotificationRelationQuery.component').then(m => m.ProgramToNotificationRelationQueryComponent)
      },

      // Program to Notification Relation List
      {
        path: 'programtonotificationrelationlist',
        loadComponent: () => import('./programToNotificationRelationList/programToNotificationRelationList.component').then(m => m.ProgramToNotificationRelationListComponent)
      },

      // Program to Notification Relation Form View
      {
        path: 'programtonotificationrelationformview',
        loadComponent: () => import('./programToNotificationRelationFormView/programToNotificationRelationFormView.component').then(m => m.ProgramToNotificationRelationFormViewComponent)
      }
    ]
  }
];
