import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SupplierCategoryComponent } from './supplierCategory.component';
import { SupplierCategoryUiConfigComponent } from './supplierCategoryUiConfig/supplierCategoryUiConfig.component';
import { SmGeneralComponent } from '../supplierMaster/smGeneral/smGeneral.component';

/**
 * Supplier Category Router configuration
 * 
 * Converted from UI-Router states:
 * - app.suppliercategory (container)
 * - app.suppliercategory.suppliercategoryuiconfig (ui config container)
 * - app.suppliercategory.suppliercategoryuiconfig.general (general ui config)
 * 
 * Migration Status: Phase 1 - Complete
 */
@NgModule({
  imports: [RouterModule.forChild([
    {
      path: '',
      component: SupplierCategoryComponent,
      children: [
        {
          path: '',
          pathMatch: 'full',
          component: SupplierCategoryComponent
        },
        {
          path: 'ui-config',
          component: SupplierCategoryUiConfigComponent,
          children: [
            {
              path: '',
              redirectTo: 'general',
              pathMatch: 'full'
            },
            {
              path: 'general',
              component: SmGeneralComponent,
              data: { 
                title: 'Supplier Category UI Config - General',
                breadcrumb: 'General'
              }
            }
          ]
        }
      ],
    }
  ])],
  exports: [RouterModule],
})
export class SupplierCategoryRoutingModule {
  
  constructor() {
    // console.log('SupplierCategory Angular Router configured - 4 routes migrated from UI-Router');
  }
}