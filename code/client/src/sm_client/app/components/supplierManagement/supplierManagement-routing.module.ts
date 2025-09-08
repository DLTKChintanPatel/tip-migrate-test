import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SupplierManagementComponent } from './supplierManagement.component';
import { LetterDistributionComponent } from './letterDistribution/letterDistribution.component';
import { PurchasingDetail } from './purchasingDetail/purchasingDetail.component';
import { SupplierRecoveryComponent } from './supplierRecovery/supplierRecovery.component';
import { ViewMonthlyResults } from './viewMonthlyResults/viewMonthlyResults.component';

/**
 * Supplier Management Router configuration
 * 
 * Converted from UI-Router states:
 * - app.suppliermanagement (container)
 * - app.suppliermanagement.letterdistribution (letter distribution)
 * - app.suppliermanagement.purchasingdetail.gridview (purchasing detail grid)
 * - app.suppliermanagement.supplierrecovery (supplier recovery)
 * - app.suppliermanagement.viewmonthlyresults.suppliergridview (monthly results grid)
 * 
 * Migration Status: Phase 1 - Complete
 */
@NgModule({
  imports: [RouterModule.forChild([
    {
      path: '',
      component: SupplierManagementComponent,
      children: [
        {
          path: '',
          redirectTo: 'letter-distribution',
          pathMatch: 'full'
        },
        {
          path: 'letter-distribution',
          component: LetterDistributionComponent,
          data: { 
            title: 'Letter Distribution',
            breadcrumb: 'Letter Distribution'
          }
        },
        {
          path: 'purchasing-detail/grid-view',
          component: PurchasingDetail,
          data: { 
            title: 'Purchasing Detail Grid View',
            breadcrumb: 'Purchasing Detail'
          }
        },
        {
          path: 'supplier-recovery',
          component: SupplierRecoveryComponent,
          data: { 
            title: 'Supplier Recovery',
            breadcrumb: 'Supplier Recovery'
          }
        },
        {
          path: 'view-monthly-results/supplier-grid-view',
          component: ViewMonthlyResults,
          data: { 
            title: 'View Monthly Results',
            breadcrumb: 'Monthly Results'
          }
        }
      ],
    }
  ])],
  exports: [RouterModule],
})
export class SupplierManagementRoutingModule {
  
  constructor() {
    // console.log('SupplierManagement Angular Router configured - 5 routes migrated from UI-Router');
  }
}