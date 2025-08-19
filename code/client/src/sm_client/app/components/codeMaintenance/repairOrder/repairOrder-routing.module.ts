import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { RepairOrder } from './repairOrder.component';
import { RepairOrderQuery } from './repairOrderQuery/repairOrderQuery.component';
import { RepairOrderList } from './repairOrderList/repairOrderList.component';
import { RepairOrderFormView } from './repairOrderFormView/repairOrderFormView.component';
import { RepairOrderWorkOrders } from './repairOrderWorkOrders/repairOrderWorkOrders.component';

/**
 * Repair Order Router configuration
 * 
 * Converted from UI-Router states:
 * - app.codemaintenance.repairorder (abstract) -> /repairorder (container)
 * - app.codemaintenance.repairorder.repairorderquery -> /repairorder/query
 * - app.codemaintenance.repairorder.repairorderlist -> /repairorder/list
 * - app.codemaintenance.repairorder.repairorderformview -> /repairorder/form
 * - app.codemaintenance.repairorder.repairorderworkorders -> /repairorder/workorders
 * 
 * Migration Status: Batch 3 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: RepairOrder,
    children: [
      {
        path: '',
        redirectTo: 'query',
        pathMatch: 'full'
      },
      {
        path: 'query',
        component: RepairOrderQuery,
        data: { 
          title: 'Repair Order Query',
          breadcrumb: 'Query'
        }
      },
      {
        path: 'list',
        component: RepairOrderList,
        data: { 
          title: 'Repair Order List',
          breadcrumb: 'List'
        }
      },
      {
        path: 'form',
        component: RepairOrderFormView,
        data: { 
          title: 'Repair Order Form',
          breadcrumb: 'Form'
        }
      },
      {
        path: 'workorders',
        component: RepairOrderWorkOrders,
        data: { 
          title: 'Repair Order Work Orders',
          breadcrumb: 'Work Orders'
        }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RepairOrderRoutingModule {
  
  constructor() {
    // console.log('RepairOrder Angular Router configured - 5 routes migrated from UI-Router');
  }
}