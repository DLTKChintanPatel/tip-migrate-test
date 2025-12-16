import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Program to Notification Relation Routes
 *
 * Routing for program to notification relation management including:
 * - Relation query and search
 * - Relation listing
 * - Relation form view for configuration
 *
 * Route structure:
 * - Query: Relation search and query interface (default)
 * - List: Relation listing view
 * - Form View: Relation configuration
 */
const routes: Routes = [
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

export const ProgramToNotificationRelationRoute = applyUnsavedChangesGuard(routes);
