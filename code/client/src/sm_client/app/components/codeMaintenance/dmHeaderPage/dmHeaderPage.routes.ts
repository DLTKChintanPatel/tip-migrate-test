import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
  path: '',
  loadComponent: () => import('./dmHeaderPage.component').then(m => m.DmHeaderPage),
  children: [
    {
      path: '',
      redirectTo: 'dmheaderpagelist',
      pathMatch: 'full'
    },
    {
      path: 'dmheaderpagelist',
      loadComponent: () => import('./dmHeaderPageList/dmHeaderPageList.component').then(m => m.DmHeaderPageList)
    },
    {
      path: 'dmheaderpagegeneral',
      loadComponent: () => import('./dmHeaderPageGeneral/dmHeaderPageGeneral.component').then(m => m.DmHeaderPageGeneral)
    },
    {
      path: 'dmheaderpagebody',
      loadComponent: () => import('./dmHeaderPageBody/dmHeaderPageBody.component').then(m => m.DmHeaderPageBody)
    }
  ]
}];

export const DmHeaderPageRoute = applyUnsavedChangesGuard(routes);

// Original UI-Router state (converted):
/*
UI-Router: name: "/app/dmheaderpage"
UI-Router: url: "/dmheaderpage"
Angular Router: path: "" with children array

Child routes:
  - dmheaderpagelist: DM Header Page List
  - dmheaderpagegeneral: DM Header Page General
  - dmheaderpagebody: DM Header Page Body
*/
