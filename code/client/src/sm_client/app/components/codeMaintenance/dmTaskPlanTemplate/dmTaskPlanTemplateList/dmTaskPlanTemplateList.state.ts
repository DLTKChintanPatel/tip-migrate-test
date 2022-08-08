import {Ng2StateDeclaration} from "@uirouter/angular";
import {DmTaskPlanTemplateList} from './dmTaskPlanTemplateList.component';

export const dmTaskPlanTemplateListState: Ng2StateDeclaration = { 
  name: "app.dmtaskplantemplate.dmtaskplantemplatelist",
  url: "/dmtaskplantemplatelist",
  component: DmTaskPlanTemplateList
};