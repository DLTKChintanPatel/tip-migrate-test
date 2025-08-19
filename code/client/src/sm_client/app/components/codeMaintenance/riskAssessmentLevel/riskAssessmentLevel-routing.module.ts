import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { RiskAssessmentLevel } from './riskAssessmentLevel.component';
import { RiskAssessmentLevelQuery } from './riskAssessmentLevelQuery/riskAssessmentLevelQuery.component';
import { RiskAssessmentLevelList } from './riskAssessmentLevelList/riskAssessmentLevelList.component';
import { RiskAssessmentLevelFormView } from './riskAssessmentLevelFormView/riskAssessmentLevelFormView.component';

/**
 * Risk Assessment Level Router configuration
 * 
 * Converted from UI-Router states:
 * - app.codemaintenance.riskassessmentlevel (abstract) -> /riskassessmentlevel (container)
 * - app.codemaintenance.riskassessmentlevel.riskassessmentlevelquery -> /riskassessmentlevel/query
 * - app.codemaintenance.riskassessmentlevel.riskassessmentlevellist -> /riskassessmentlevel/list
 * - app.codemaintenance.riskassessmentlevel.riskassessmentlevelformview -> /riskassessmentlevel/form
 * 
 * Migration Status: Batch 3 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: RiskAssessmentLevel,
    children: [
      {
        path: '',
        redirectTo: 'query',
        pathMatch: 'full'
      },
      {
        path: 'query',
        component: RiskAssessmentLevelQuery,
        data: { 
          title: 'Risk Assessment Level Query',
          breadcrumb: 'Query'
        }
      },
      {
        path: 'list',
        component: RiskAssessmentLevelList,
        data: { 
          title: 'Risk Assessment Level List',
          breadcrumb: 'List'
        }
      },
      {
        path: 'form',
        component: RiskAssessmentLevelFormView,
        data: { 
          title: 'Risk Assessment Level Form',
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
export class RiskAssessmentLevelRoutingModule {
  
  constructor() {
    // console.log('RiskAssessmentLevel Angular Router configured - 4 routes migrated from UI-Router');
  }
}