import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

/**
 * Logged In Users Screen Routes (Tier 3)
 *
 * Defines routes for the Logged In Users screen and its child views.
 * Colocated with the loggedInUsers component for better maintainability.
 * System monitoring routes - read-only.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./loggedInUsers.component').then(m => m.LoggedInUsersComponent),
    children: [
      {
        path: '',
        redirectTo: 'loggedinuserslist',
        pathMatch: 'full'
      },
      {
        path: 'loggedinuserslist',
        loadComponent: () => import('./loggedInUsersList/loggedInUsersList.component').then(m => m.LoggedInUsersListComponent)
      },
      {
        path: 'loggedinuserschart',
        loadComponent: () => import('./loggedInUsersChart/loggedInUsersChart.component').then(m => m.LoggedInUsersChartComponent)
      }
    ]
  }
];

export const LoggedInUsersRoute = applyUnsavedChangesGuard(routes);
