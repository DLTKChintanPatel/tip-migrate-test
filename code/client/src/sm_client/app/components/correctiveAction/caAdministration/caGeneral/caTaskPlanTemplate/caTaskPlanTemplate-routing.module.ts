import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { CaTaskPlanTemplate } from './caTaskPlanTemplate.component';
import { CaTaskPlanTemplateQuery } from './caTaskPlanTemplateQuery/caTaskPlanTemplateQuery.component';
import { CaTaskPlanTemplateList } from './caTaskPlanTemplateList/caTaskPlanTemplateList.component';
import { CaTaskPlanTemplateFormView } from './caTaskPlanTemplateFormView/caTaskPlanTemplateFormView.component';

/**
 * CA Task Plan Template Router configuration
 * 
 * Converted from UI-Router states:
 * - app.correctiveaction.caadministration.cageneral.cataskplantemplate (abstract) -> /cataskplantemplate (container)
 * - app.correctiveaction.caadministration.cageneral.cataskplantemplate.cataskplantemplatequery -> /cataskplantemplate/query
 * - app.correctiveaction.caadministration.cageneral.cataskplantemplate.cataskplantemplatelist -> /cataskplantemplate/list
 * - app.correctiveaction.caadministration.cageneral.cataskplantemplate.cataskplantemplateformview -> /cataskplantemplate/form
 * 
 * Migration Status: Batch 3 - Complete
 */
const routes: Routes = [
  {
    path: '',
    component: CaTaskPlanTemplate,
    children: [
      {
        path: '',
        redirectTo: 'query',
        pathMatch: 'full'
      },
      {
        path: 'query',
        component: CaTaskPlanTemplateQuery,
        data: { 
          title: 'CA Task Plan Template Query',
          breadcrumb: 'Query'
        }
      },
      {
        path: 'list',
        component: CaTaskPlanTemplateList,
        data: { 
          title: 'CA Task Plan Template List',
          breadcrumb: 'List'
        }
      },
      {
        path: 'form',
        component: CaTaskPlanTemplateFormView,
        data: { 
          title: 'CA Task Plan Template Form',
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
export class CaTaskPlanTemplateRoutingModule {
  
  constructor() {
    // console.log('CaTaskPlanTemplate Angular Router configured - 4 routes migrated from UI-Router');
  }
}