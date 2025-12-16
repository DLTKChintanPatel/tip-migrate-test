import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Login ID Screen Routes (Tier 3)
 *
 * Defines routes for the Login ID screen and its child views.
 * Colocated with the loginId component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./loginId.component').then(m => m.LoginIdComponent),
    children: [
      {
        path: '',
        redirectTo: 'loginidquery',
        pathMatch: 'full'
      },
      {
        path: 'loginidquery',
        loadComponent: () => import('./loginIdQuery/loginIdQuery.component').then(m => m.LoginIdQueryComponent)
      },
      {
        path: 'loginidlist',
        loadComponent: () => import('./loginIdList/loginIdList.component').then(m => m.LoginIdListComponent)
      },
      {
        path: 'loginiddetails',
        loadComponent: () => import('./loginIdDetails/loginIdDetails.component').then(m => m.LoginIdDetailsComponent)
      },
      {
        path: 'currentbusinessunit',
        loadComponent: () => import('./currenBusinessUnit/currentBusinessUnit.component').then(m => m.CurrentBusinessUnitComponent)
      },
      {
        path: 'exportlicenselist',
        loadComponent: () => import('./exportLicenseList/exportLicenseList.component').then(m => m.ExportLicenseListComponent)
      },
      {
        path: 'loginidprogramcodeaccess',
        loadComponent: () => import('./loginIdProgramCodeAccess/loginIdProgramCodeAccess.component').then(m => m.LoginIdProgramCodeAccessComponent)
      },
      {
        path: 'loginidprojectaccess',
        loadComponent: () => import('./loginIdProjectAccess/loginIdProjectAccess.component').then(m => m.LoginIdProjectAccessComponent)
      },
      {
        path: 'loginidsupplieraccess',
        loadComponent: () => import('./loginIdSupplierAccess/loginIdSupplierAccess.component').then(m => m.loginIdSupplierAccessComponent)
      },
      {
        path: 'loginidsecuritygrouplist',
        loadComponent: () => import('./securityGroupList/securityGroupList.component').then(m => m.SecurityGroupListComponent)
      }
    ]
  }
];

export const LoginIdRoute = applyUnsavedChangesGuard(routes);
