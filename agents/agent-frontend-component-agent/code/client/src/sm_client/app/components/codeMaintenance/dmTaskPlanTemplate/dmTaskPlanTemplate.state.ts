import {Ng2StateDeclaration} from "@uirouter/angular";
import { DmTaskPlanTemplate } from "./dmTaskPlanTemplate.component";

export const dmTaskPlanTemplateState: Ng2StateDeclaration = { 
  name: "app.dmtaskplantemplate",
  url: "/dmtaskplantemplate",
  component: DmTaskPlanTemplate,
  abstract: true,
  params:   {
    "accessType": null,
    "module":     null
  }
};