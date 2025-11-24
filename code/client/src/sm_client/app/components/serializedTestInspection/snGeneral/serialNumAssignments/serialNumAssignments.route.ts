// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const serialNumAssignmentsRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./serialNumAssignments.component').then(m => m.SerialNumAssignments),
    children: [
      {
        path: '',
        redirectTo: 'serialnumassignmentsquery',
        pathMatch: 'full'
      },
      {
        path: 'serialnumassignmentsquery',
        loadComponent: () => import('./serialNumAssignmentsQuery/serialNumAssignmentsQuery.component').then(m => m.SerialNumAssignmentsQuery)
      },
      {
        path: 'serialnumassignmentslist',
        loadComponent: () => import('./serialNumAssignmentsList/serialNumAssignmentsList.component').then(m => m.SerialNumAssignmentsList)
      },
      {
        path: 'serialnumassignmentsformview',
        loadComponent: () => import('./serialNumAssignmentsFormView/serialNumAssignmentsFormView.component').then(m => m.SerialNumAssignmentsFormView)
      },
      {
        path: 'serialnumassignmentstransactions',
        loadComponent: () => import('./serialNumAssignmentsTransactions/serialNumAssignmentsTransactions.component').then(m => m.SerialNumAssignmentsTransactions)
      }
    ]
  }
];
