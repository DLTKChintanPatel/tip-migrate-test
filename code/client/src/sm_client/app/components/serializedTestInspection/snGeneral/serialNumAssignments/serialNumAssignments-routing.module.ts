import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SerialNumAssignments } from './serialNumAssignments.component';
import { SerialNumAssignmentsList } from './serialNumAssignmentsList/serialNumAssignmentsList.component';
import { SerialNumAssignmentsQuery } from './serialNumAssignmentsQuery/serialNumAssignmentsQuery.component';
import { SerialNumAssignmentsFormView } from './serialNumAssignmentsFormView/serialNumAssignmentsFormView.component';
import { SerialNumAssignmentsTransactions } from './serialNumAssignmentsTransactions/serialNumAssignmentsTransactions.component';

/**
 * Serial Number Assignments Router configuration
 * 
 * Converted from UI-Router states:
 * - app.serialnumassignments (container)
 * - app.serialnumassignments.serialnumassignmentslist (list)
 * - app.serialnumassignments.serialnumassignmentsquery (query)
 * - app.serialnumassignments.serialnumassignmentsformview (form)
 * - app.serialnumassignments.serialnumassignmentstransactions (transactions)
 * 
 * Migration Status: Phase 1 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: SerialNumAssignments,
    children: [
      {
        path: '',
        redirectTo: 'list',
        pathMatch: 'full'
      },
      {
        path: 'list',
        component: SerialNumAssignmentsList,
        data: { 
          title: 'Serial Number Assignments List',
          breadcrumb: 'List'
        }
      },
      {
        path: 'query',
        component: SerialNumAssignmentsQuery,
        data: { 
          title: 'Serial Number Assignments Query',
          breadcrumb: 'Query'
        }
      },
      {
        path: 'form',
        component: SerialNumAssignmentsFormView,
        data: { 
          title: 'Serial Number Assignments Form',
          breadcrumb: 'Form'
        }
      },
      {
        path: 'transactions',
        component: SerialNumAssignmentsTransactions,
        data: { 
          title: 'Serial Number Assignments Transactions',
          breadcrumb: 'Transactions'
        }
      }
    ],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [],
})
export class SerialNumAssignmentsRoutingModule {
  
  constructor() {
    // console.log('SerialNumAssignments Angular Router configured - 5 routes migrated from UI-Router');
  }
}

export { routes };