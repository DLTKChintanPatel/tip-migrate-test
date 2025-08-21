import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ChReports as ChReportsComponent } from './chReports.component';
import { ChToNcRelation } from './chToNcRelation/chToNcRelation.component';
import { ChToCaRelation } from './chToCaRelation/chToCaRelation.component';
import { ChListing } from './chListing/chListing.component';
import { ChPareto } from './chPareto/chPareto.component';
import { ChLetter } from './chLetter/chLetter.component';

/**
 * CH Reports Router configuration
 * 
 * Converted from UI-Router states:
 * - app.complainthandling.administration.reports -> /reports (container)
 * - app.complainthandling.administration.reports.tonc -> /reports/to-nc-relation
 * - app.complainthandling.administration.reports.toca -> /reports/to-ca-relation  
 * - app.complainthandling.administration.reports.listing -> /reports/listing
 * - app.complainthandling.administration.reports.pareto -> /reports/pareto
 * - app.complainthandling.administration.reports.letter -> /reports/letter
 * 
 * Migration Status: Phase 1 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: ChReportsComponent,
    children: [
      {
        path: '',
        redirectTo: 'listing',
        pathMatch: 'full'
      },
      {
        path: 'to-nc-relation',
        component: ChToNcRelation,
        data: { 
          title: 'CH To NC Relation Report',
          breadcrumb: 'To NC Relation'
        }
      },
      {
        path: 'to-ca-relation',
        component: ChToCaRelation,
        data: { 
          title: 'CH To CA Relation Report',
          breadcrumb: 'To CA Relation'
        }
      },
      {
        path: 'listing',
        component: ChListing,
        data: { 
          title: 'CH Listing Report',
          breadcrumb: 'Listing'
        }
      },
      {
        path: 'pareto',
        component: ChPareto,
        data: { 
          title: 'CH Pareto Report',
          breadcrumb: 'Pareto'
        }
      },
      {
        path: 'letter',
        component: ChLetter,
        data: { 
          title: 'CH Letter Report',
          breadcrumb: 'Letter'
        }
      }
    ],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [],
})
export class ChReportsRoutingModule {
  
  constructor() {
    // console.log('ChReports Angular Router configured - 6 report routes migrated from UI-Router');
  }
}