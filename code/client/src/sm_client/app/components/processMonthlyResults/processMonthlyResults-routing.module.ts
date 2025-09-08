import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ProcessMonthlyResults } from './processMonthlyResults.component';
import { ReceivingDelivery } from './receivingDelivery/receivingDelivery.component';

/**
 * Process Monthly Results Router configuration
 * 
 * Converted from UI-Router states:
 * - app.processmonthlyresults (container)
 * - app.processmonthlyresults.receivingdelivery (receiving delivery)
 * 
 * Migration Status: Phase 1 - Complete
 */
@NgModule({
  imports: [RouterModule.forChild([
    {
      path: '',
      component: ProcessMonthlyResults,
      children: [
        {
          path: '',
          redirectTo: 'receiving-delivery',
          pathMatch: 'full'
        },
        {
          path: 'receiving-delivery',
          component: ReceivingDelivery,
          data: { 
            title: 'Receiving Delivery Results',
            breadcrumb: 'Receiving Delivery'
          }
        }
      ],
    }
  ])],
  exports: [RouterModule],
})
export class ProcessMonthlyResultsRoutingModule {
  
  constructor() {
    // console.log('ProcessMonthlyResults Angular Router configured - 2 routes migrated from UI-Router');
  }
}