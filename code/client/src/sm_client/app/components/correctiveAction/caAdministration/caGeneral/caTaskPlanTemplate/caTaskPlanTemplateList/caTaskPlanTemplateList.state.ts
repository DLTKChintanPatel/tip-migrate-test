import {Ng2StateDeclaration} from "@uirouter/angular";
import {CaTaskPlanTemplateList} from './caTaskPlanTemplateList.component';

export const caTaskPlanTemplateListState: Ng2StateDeclaration = { 
  name: "app.cataskplantemplate.cataskplantemplatelist",
  url: "/cataskplantemplatelist",
  component: CaTaskPlanTemplateList
};