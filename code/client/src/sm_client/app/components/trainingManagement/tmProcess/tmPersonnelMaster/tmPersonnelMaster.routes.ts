import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tmPersonnelMaster.component').then(m => m.TmPersonnelMasterComponent),
    children: [
      {
        path: '',
        redirectTo: 'tmpersonnelmasterlist',
        pathMatch: 'full'
      },
      {
        path: 'tmpersonnelmasterlist',
        loadComponent: () => import('./tmPersonnelMasterList/tmPersonnelMasterList.component').then(m => m.TmPersonnelMasterListComponent)
      },
      {
        path: 'personnelmaster',
        loadComponent: () => import('./personnelMaster/personnelMaster.component').then(m => m.PersonnelMasterComponent)
      },
      {
        path: 'tmbusinessunit',
        loadComponent: () => import('./tmBusinessUnit/tmBusinessUnit.component').then(m => m.TmBusinessUnitComponent)
      }
    ]
  }
];

export const TmPersonnelMasterRoutes = applyUnsavedChangesGuard(routes);
