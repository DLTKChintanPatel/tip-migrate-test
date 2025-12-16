import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * SFE Work Order Priority Routes
 *
 * Routing for shop floor execution work order priority code table management including:
 * - Priority query and search
 * - Priority listing
 * - Priority form view for create/edit
 *
 * Route structure:
 * - Query: Priority search and query interface (default)
 * - List: Priority listing view
 * - Form View: Priority creation and editing
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./sfeWorkOrderPriority.component').then(m => m.SfeWorkOrderPriority),
    children: [
      {
        path: '',
        redirectTo: 'sfeworkorderpriorityquery',
        pathMatch: 'full'
      },
      {
        path: 'sfeworkorderpriorityquery',
        loadComponent: () => import('./sfeWorkOrderPriorityQuery/sfeWorkOrderPriorityQuery.component').then(m => m.SfeWorkOrderPriorityQuery)
      },
      {
        path: 'sfeworkorderprioritylist',
        loadComponent: () => import('./sfeWorkOrderPriorityList/sfeWorkOrderPriorityList.component').then(m => m.SfeWorkOrderPriorityList)
      },
      {
        path: 'sfeworkorderpriorityformview',
        loadComponent: () => import('./sfeWorkOrderPriorityFormView/sfeWorkOrderPriorityFormView.component').then(m => m.SfeWorkOrderPriorityFormView)
      }
    ]
  }
];

export const SfeWorkOrderPriorityRoute = applyUnsavedChangesGuard(routes);
