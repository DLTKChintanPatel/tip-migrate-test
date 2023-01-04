import {Ng2StateDeclaration} from "@uirouter/angular";
import {NcTaskPlanTemplateList} from './ncTaskPlanTemplateList.component';

export const ncTaskPlanTemplateListState: Ng2StateDeclaration = { 
  name: "app.nctaskplantemplate.nctaskplantemplatelist",
  url: "/nctaskplantemplatelist",
  component: NcTaskPlanTemplateList
};