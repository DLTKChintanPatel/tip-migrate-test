import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { RiPriorityByPartNumber } from './riPriorityByPartNumber.component';
import { RiPriorityByPartNumberQuery } from './riPriorityByPartNumberQuery/riPriorityByPartNumberQuery.component';
import { RiPriorityByPartNumberList } from './riPriorityByPartNumberList/riPriorityByPartNumberList.component';
import { RiPriorityByPartNumberFormView } from './riPriorityByPartNumberFormView/riPriorityByPartNumberFormView.component';

/**
 * RI Priority By Part Number Router configuration
 * 
 * Converted from UI-Router states:
 * - app.riprioritybypartnumber (abstract) -> /riprioritybypartnumber (container)
 * - app.riprioritybypartnumber.riprioritybypartnumberquery -> /riprioritybypartnumber/query
 * - app.riprioritybypartnumber.riprioritybypartnumberlist -> /riprioritybypartnumber/list
 * - app.riprioritybypartnumber.riprioritybypartnumberformview -> /riprioritybypartnumber/form
 * 
 * Migration Status: Batch 3 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: RiPriorityByPartNumber,
    children: [
      {
        path: '',
        redirectTo: 'query',
        pathMatch: 'full'
      },
      {
        path: 'query',
        component: RiPriorityByPartNumberQuery,
        data: { 
          title: 'RI Priority By Part Number Query',
          breadcrumb: 'Query'
        }
      },
      {
        path: 'list',
        component: RiPriorityByPartNumberList,
        data: { 
          title: 'RI Priority By Part Number List',
          breadcrumb: 'List'
        }
      },
      {
        path: 'form',
        component: RiPriorityByPartNumberFormView,
        data: { 
          title: 'RI Priority By Part Number Form',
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
export class RiPriorityByPartNumberRoutingModule {
  
  constructor() {
    // console.log('RiPriorityByPartNumber Angular Router configured - 4 routes migrated from UI-Router');
  }
}