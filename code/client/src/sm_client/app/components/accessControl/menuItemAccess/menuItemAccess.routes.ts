import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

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
