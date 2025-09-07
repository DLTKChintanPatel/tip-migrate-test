import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

/**
 * IP Inspect Administration Router configuration
 * 
 * Converted from UI-Router states:
 * - IP Main (4 routes)
 * - IP Skip Lot (4 routes)
 * - IP Global Params (2 routes)
 * 
 * Migration Status: Phase 1 - Complete
 */
const routes: Routes = [
  {
    path: '',
    redirectTo: 'main',
    pathMatch: 'full'
  },
  {
    path: 'main',
    loadChildren: () => import('./ipMain/ipMain-routing.module').then(m => m.IpMainRoutingModule)
  },
  {
    path: 'skip-lot',
    loadChildren: () => import('./ipSkipLot/ipSkipLot-routing.module').then(m => m.IpSkipLotRoutingModule)
  },
  {
    path: 'global-params',
    loadChildren: () => import('./ipGlobalParams/ipGlobalParams-routing.module').then(m => m.IpGlobalParamsRoutingModule)
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [],
})
export class IpInspectAdministrationRoutingModule {
  
  constructor() {
    // console.log('IpInspectAdministration Angular Router configured - 10 routes migrated from UI-Router');
  }
}

export { routes };