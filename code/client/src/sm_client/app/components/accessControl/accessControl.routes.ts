import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./accessControl.component').then(m => m.AccessControlComponent),
    children: [
      {
        path: '',
        redirectTo: 'loginid',
        pathMatch: 'full'
      },

      {
        path: 'loginid',
        loadChildren: () => import('./loginId/loginId.routes').then(m => m.LoginIdRoute)
      },

      {
        path: 'businessunitsetup',
        loadChildren: () => import('./businessUnitSetup/businessUnitSetup.routes').then(m => m.BusinessUnitSetupRoute)
      },

      {
        path: 'acsecuritygroup',
        loadChildren: () => import('./acAdministration/acGeneral/acSecurityGroup/acSecurityGroup.routes').then(m => m.AcSecurityGroupRoute)
      },

      {
        path: 'acworkday',
        loadChildren: () => import('./acAdministration/acProductSetup/acWorkDay/acWorkDay.routes').then(m => m.AcWorkDayRoute)
      },

      {
        path: 'globalproductparameters',
        loadChildren: () => import('./acAdministration/acProductSetup/globalProductParameters/globalProductParameters.routes').then(m => m.GlobalProductParametersRoute)
      },

      {
        path: 'menuitemaccess',
        loadChildren: () => import('./menuItemAccess/menuItemAccess.routes').then(m => m.MenuItemAccessRoute)
      },

      {
        path: 'transactionlog',
        loadChildren: () => import('./acAdministration/acGeneral/transactionLog/transactionLog.routes').then(m => m.TransactionLogRoute)
      },

      {
        path: 'loggedinusers',
        loadChildren: () => import('./acAdministration/acGeneral/loggedInUsers/loggedInUsers.routes').then(m => m.LoggedInUsersRoute)
      },

      {
        path: 'serverlogmaintenance',
        loadChildren: () => import('./acAdministration/acGeneral/serverLogMaintenance/serverLogMaintenance.routes').then(m => m.ServerLogMaintenanceRoute)
      },

      {
        path: 'importexportbusettings',
        loadComponent: () => import('./acAdministration/acProductSetup/importExportBuSettings/importExportBuSettings.component').then(m => m.ImportExportBuSettingsComponent)
      }
    ]
  }
];

export const AccessControlRoute = applyUnsavedChangesGuard(routes);
