import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { MdWorkOrderComponent } from './mdWorkOrder.component';
import { WOQueryComponent } from './woQuery/woQuery.component';

/**
 * Work Order Router configuration
 * 
 * Converted from UI-Router states:
 * - app.masterdata.mdworkorder (container)
 * - app.masterdata.mdworkorder.woquery (query)
 * 
 * Migration Status: Phase 1 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: MdWorkOrderComponent,
    children: [
      {
        path: '',
        redirectTo: 'query',
        pathMatch: 'full'
      },
      {
        path: 'query',
        component: WOQueryComponent,
        data: { 
          title: 'Work Order Query',
          breadcrumb: 'Query'
        }
      }
    ],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [],
})
export class MdWorkOrderRoutingModule {
  
  constructor() {
    // console.log('MdWorkOrder Angular Router configured - 2 routes migrated from UI-Router');
  }
}

export { routes };