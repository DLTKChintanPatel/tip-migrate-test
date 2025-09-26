// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DmTaskPlanTemplate } from './dmTaskPlanTemplate.component';
import { dmTaskPlanTemplateQueryRoute } from './dmTaskPlanTemplateQuery/dmTaskPlanTemplateQuery.state';
import { dmTaskPlanTemplateListRoute } from './dmTaskPlanTemplateList/dmTaskPlanTemplateList.state';
import { dmTaskPlanTemplateFormViewRoute } from './dmTaskPlanTemplateFormView/dmTaskPlanTemplateFormView.state';

export const dmTaskPlanTemplateRoute: Route = {
  path: 'dmtaskplantemplate',
  component: DmTaskPlanTemplate,
  children: [
    {
      path: '',
      redirectTo: 'dmtaskplantemplatequery',
      pathMatch: 'full'
    },
    dmTaskPlanTemplateQueryRoute,
    dmTaskPlanTemplateListRoute,
    dmTaskPlanTemplateFormViewRoute
  ]
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.dmtaskplantemplate"
UI-Router: url: "/dmtaskplantemplate"
UI-Router: abstract: true
Angular Router: path: "dmtaskplantemplate" with children array
*/