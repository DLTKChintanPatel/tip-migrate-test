import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { CaEscalation } from './caEscalation.component';
import { CaEscalationQuery } from './caEscalationQuery/caEscalationQuery.component';
import { CaEscalationList } from './caEscalationList/caEscalationList.component';
import { CaEscalationFormView } from './caEscalationFormView/caEscalationFormView.component';

/**
 * CA Escalation Router configuration
 * 
 * Converted from UI-Router states:
 * - app.correctiveaction.caadministration.cageneral.caescalation (abstract) -> /caescalation (container)
 * - app.correctiveaction.caadministration.cageneral.caescalation.caescalationquery -> /caescalation/query
 * - app.correctiveaction.caadministration.cageneral.caescalation.caescalationlist -> /caescalation/list
 * - app.correctiveaction.caadministration.cageneral.caescalation.caescalationformview -> /caescalation/form
 * 
 * Migration Status: Batch 3 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: CaEscalation,
    children: [
      {
        path: '',
        redirectTo: 'query',
        pathMatch: 'full'
      },
      {
        path: 'query',
        component: CaEscalationQuery,
        data: { 
          title: 'CA Escalation Query',
          breadcrumb: 'Query'
        }
      },
      {
        path: 'list',
        component: CaEscalationList,
        data: { 
          title: 'CA Escalation List',
          breadcrumb: 'List'
        }
      },
      {
        path: 'form',
        component: CaEscalationFormView,
        data: { 
          title: 'CA Escalation Form',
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
export class CaEscalationRoutingModule {
  
  constructor() {
    // console.log('CaEscalation Angular Router configured - 4 routes migrated from UI-Router');
  }
}