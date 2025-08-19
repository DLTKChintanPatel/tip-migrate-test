import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { RiSkipLotGeneral } from './riSkipLotGeneral.component';
import { RiSkipLotGeneralQuery } from './riSkipLotGeneralQuery/riSkipLotGeneralQuery.component';
import { RiSkipLotGeneralList } from './riSkipLotGeneralList/riSkipLotGeneralList.component';
import { RiSkipLotGeneralFormView } from './riSkipLotGeneralFormView/riSkipLotGeneralFormView.component';

/**
 * RI Skip Lot General Router configuration
 * 
 * Converted from UI-Router states:
 * - app.codemaintenance.riskiplotgeneral (abstract) -> /riskiplotgeneral (container)
 * - app.codemaintenance.riskiplotgeneral.riskiplotgeneralquery -> /riskiplotgeneral/query
 * - app.codemaintenance.riskiplotgeneral.riskiplotgenerallist -> /riskiplotgeneral/list
 * - app.codemaintenance.riskiplotgeneral.riskiplotgeneralformview -> /riskiplotgeneral/form
 * 
 * Migration Status: Batch 3 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: RiSkipLotGeneral,
    children: [
      {
        path: '',
        redirectTo: 'query',
        pathMatch: 'full'
      },
      {
        path: 'query',
        component: RiSkipLotGeneralQuery,
        data: { 
          title: 'RI Skip Lot General Query',
          breadcrumb: 'Query'
        }
      },
      {
        path: 'list',
        component: RiSkipLotGeneralList,
        data: { 
          title: 'RI Skip Lot General List',
          breadcrumb: 'List'
        }
      },
      {
        path: 'form',
        component: RiSkipLotGeneralFormView,
        data: { 
          title: 'RI Skip Lot General Form',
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
export class RiSkipLotGeneralRoutingModule {
  
  constructor() {
    // console.log('RiSkipLotGeneral Angular Router configured - 4 routes migrated from UI-Router');
  }
}