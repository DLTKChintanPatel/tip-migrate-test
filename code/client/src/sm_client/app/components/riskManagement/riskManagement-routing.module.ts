import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { RiskManagementComponent } from './riskManagement.component';
import { RskListComponent } from './rsklist/rskList.component';

/**
 * Risk Management Router configuration
 * 
 * Converted from UI-Router states:
 * - app.riskmanagement (container)
 * - app.riskmanagement.rsklist (risk list)
 * 
 * Migration Status: Phase 1 - Complete
 */
@NgModule({
  imports: [RouterModule.forChild([
    {
      path: '',
      component: RiskManagementComponent,
      children: [
        {
          path: '',
          redirectTo: 'risk-list',
          pathMatch: 'full'
        },
        {
          path: 'risk-list',
          component: RskListComponent,
          data: { 
            title: 'Risk Management List',
            breadcrumb: 'Risk List'
          }
        }
      ],
    }
  ])],
  exports: [RouterModule],
})
export class RiskManagementRoutingModule {
  
  constructor() {
    // console.log('RiskManagement Angular Router configured - 2 routes migrated from UI-Router');
  }
}