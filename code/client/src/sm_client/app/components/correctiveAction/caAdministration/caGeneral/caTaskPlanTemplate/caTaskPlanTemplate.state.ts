import {Ng2StateDeclaration} from "@uirouter/angular";
import { CaTaskPlanTemplate } from "./caTaskPlanTemplate.component";

export const caTaskPlanTemplateState: Ng2StateDeclaration = { 
  name: "app.cataskplantemplate",
  url: "/cataskplantemplate",
  component: CaTaskPlanTemplate,
  abstract: true,
  params:   {
    "accessType": null,
    "module":     null
  }
};