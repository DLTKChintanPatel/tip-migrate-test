import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ChVoidComplaintComponent } from './chVoidComplaint.component';
import { ChVoidComplaintFormView } from './chVoidComplaintFormView/chVoidComplaintFormView.component';
import { ChVoidComplaintList } from './chVoidComplaintList/chVoidComplaintList.component';
import { ChVoidComplaintQuery } from './chVoidComplaintQuery/chVoidComplaintQuery.component';

/**
 * CH Void Complaint Router configuration
 * 
 * Converted from UI-Router states:
 * - Void Complaint (container)
 * - Form View
 * - List
 * - Query
 * 
 * Migration Status: Phase 1 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: ChVoidComplaintComponent,
    children: [
      {
        path: '',
        redirectTo: 'query',
        pathMatch: 'full'
      },
      {
        path: 'form',
        component: ChVoidComplaintFormView,
        data: { 
          title: 'Void Complaint Form',
          breadcrumb: 'Form'
        }
      },
      {
        path: 'list',
        component: ChVoidComplaintList,
        data: { 
          title: 'Void Complaint List',
          breadcrumb: 'List'
        }
      },
      {
        path: 'query',
        component: ChVoidComplaintQuery,
        data: { 
          title: 'Void Complaint Query',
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
export class ChVoidComplaintRoutingModule {
  
  constructor() {
    // console.log('ChVoidComplaint Angular Router configured - 4 routes migrated from UI-Router');
  }
}