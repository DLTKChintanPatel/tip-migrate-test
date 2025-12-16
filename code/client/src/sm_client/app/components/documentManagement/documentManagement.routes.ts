import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

/**
 * Document Management Routes
 *
 * Routing for document management including:
 * - DM Process for document workflow
 * - Session Variables management
 *
 * Route structure:
 * - DM Process: Document management workflow (default)
 * - Session Variables: Session variable configuration
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./documentManagement.component').then(m => m.DocumentManagement),
    children: [
      {
        path: '',
        redirectTo: 'dmprocess',
        pathMatch: 'full'
      },
      {
        path: 'dmprocess',
        loadChildren: () => import('./dmProcess/dmProcess.routes').then(m => m.dmProcessRoute)
      },
      {
        path: 'sessionvariables',
        loadComponent: () => import('./sessionVariables/sessionVariables.component').then(m => m.SessionVariables)
      }
    ]
  }
];

// dmprocess already has its own guards, sessionvariables will get guard
export const DocumentManagementRoute = applyUnsavedChangesGuard(routes);
