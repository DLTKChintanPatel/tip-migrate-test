import {Ng2StateDeclaration} from "@uirouter/angular";
import { NcTaskPlanTemplate } from "./ncTaskPlanTemplate.component";

export const ncTaskPlanTemplateState: Ng2StateDeclaration = { 
  name: "app.nctaskplantemplate",
  url: "/nctaskplantemplate",
  component: NcTaskPlanTemplate,
  abstract: true,
  params:   {
    "accessType": null,
    "module":     null
  }
};