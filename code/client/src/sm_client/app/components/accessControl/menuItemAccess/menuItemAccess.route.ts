// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const MenuItemAccessRoute: Routes = [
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
