import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SupplierMasterComponent } from './supplierMaster.component';
import { SupplierQueryComponent } from './supplierQuery/supplierQuery.component';

/**
 * Supplier Master Router configuration
 * 
 * Converted from UI-Router states:
 * - app.suppliermaster (container)
 * - app.suppliermaster.supplierquery (query)
 * 
 * Migration Status: Phase 1 - Complete
 */
@NgModule({
  imports: [RouterModule.forChild([
    {
      path: '',
      component: SupplierMasterComponent,
      children: [
        {
          path: '',
          redirectTo: 'query',
          pathMatch: 'full'
        },
        {
          path: 'query',
          component: SupplierQueryComponent,
          data: { 
            title: 'Supplier Master Query',
            breadcrumb: 'Query'
          }
        }
      ],
    }
  ])],
  exports: [RouterModule],
})
export class SupplierMasterRoutingModule {
  
  constructor() {
    // console.log('SupplierMaster Angular Router configured - 2 routes migrated from UI-Router');
  }
}