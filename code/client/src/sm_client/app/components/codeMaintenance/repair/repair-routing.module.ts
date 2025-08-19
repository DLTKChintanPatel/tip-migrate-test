import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Repair } from './repair.component';
import { RepairQuery } from './repairQuery/repairQuery.component';
import { RepairList } from './repairList/repairList.component';
import { RepairFormView } from './repairFormView/repairFormView.component';

/**
 * Repair Router configuration
 * 
 * Converted from UI-Router states:
 * - app.codemaintenance.repair (abstract) -> /repair (container)
 * - app.codemaintenance.repair.repairquery -> /repair/query
 * - app.codemaintenance.repair.repairlist -> /repair/list
 * - app.codemaintenance.repair.repairformview -> /repair/form
 * 
 * Migration Status: Batch 3 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: Repair,
    children: [
      {
        path: '',
        redirectTo: 'query',
        pathMatch: 'full'
      },
      {
        path: 'query',
        component: RepairQuery,
        data: { 
          title: 'Repair Query',
          breadcrumb: 'Query'
        }
      },
      {
        path: 'list',
        component: RepairList,
        data: { 
          title: 'Repair List',
          breadcrumb: 'List'
        }
      },
      {
        path: 'form',
        component: RepairFormView,
        data: { 
          title: 'Repair Form',
          breadcrumb: 'Form'
        }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RepairRoutingModule {
  
  constructor() {
    // console.log('Repair Angular Router configured - 4 routes migrated from UI-Router');
  }
}