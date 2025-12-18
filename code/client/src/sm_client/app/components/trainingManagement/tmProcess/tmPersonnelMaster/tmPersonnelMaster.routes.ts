import { Routes } from '@angular/router';

export const TmPersonnelMasterRoutes: Routes = [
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
