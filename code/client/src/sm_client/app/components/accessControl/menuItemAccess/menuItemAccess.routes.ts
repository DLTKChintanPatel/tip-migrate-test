import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Menu Item Access Screen Routes (Tier 3)
 *
 * Defines routes for the Menu Item Access screen and its child views.
 * Colocated with the menuItemAccess component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./menuItemAccess.component').then(m => m.MenuItemAccess),
    children: [
      {
        path: '',
        redirectTo: 'securitygrouplist',
        pathMatch: 'full'
      },
      {
        path: 'menuitemaccessdetails',
        loadComponent: () => import('./menuItemAccessDetails/menuItemAccessDetails.component').then(m => m.MenuItemAccessDetails)
      },
      {
        path: 'securitygrouplist',
        loadComponent: () => import('./securityGroupList/securityGroupList.component').then(m => m.SecurityGroupList)
      }
    ]
  }
];

export const MenuItemAccessRoute = applyUnsavedChangesGuard(routes);
