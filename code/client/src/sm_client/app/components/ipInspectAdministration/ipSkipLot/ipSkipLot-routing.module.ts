import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { IpSkipLotComponent } from './ipSkipLot.component';
import { IpSkipLotList } from './ipSkipLotList/ipSkipLotList.component';
import { IpSkipLotFormView } from './ipSkipLotFormView/ipSkipLotFormView.component';
import { IpSkipLotQuery } from './ipSkipLotQuery/ipSkipLotQuery.component';

/**
 * IP Skip Lot Router configuration
 * 
 * Converted from UI-Router states:
 * - IP Skip Lot (container)
 * - List
 * - Form View
 * - Query
 * 
 * Migration Status: Phase 1 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: IpSkipLotComponent,
    children: [
      {
        path: '',
        redirectTo: 'query',
        pathMatch: 'full'
      },
      {
        path: 'list',
        component: IpSkipLotList,
        data: { 
          title: 'IP Skip Lot List',
          breadcrumb: 'List'
        }
      },
      {
        path: 'form',
        component: IpSkipLotFormView,
        data: { 
          title: 'IP Skip Lot Form',
          breadcrumb: 'Form'
        }
      },
      {
        path: 'query',
        component: IpSkipLotQuery,
        data: { 
          title: 'IP Skip Lot Query',
          breadcrumb: 'Query'
        }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class IpSkipLotRoutingModule {
  
  constructor() {
    // console.log('IpSkipLot Angular Router configured - 4 routes migrated from UI-Router');
  }
}