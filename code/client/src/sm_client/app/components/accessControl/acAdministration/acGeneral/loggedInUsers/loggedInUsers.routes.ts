import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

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
