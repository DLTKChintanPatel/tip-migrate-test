import {Ng2StateDeclaration} from "@uirouter/angular";
import { CmTaskPlanComponent } from "./cmTaskPlan.component";

export const cmTaskPlanState: Ng2StateDeclaration = {
  name: "app.changemanagement.cmtaskplan",
  url: "/cmtaskplan",
  component: CmTaskPlanComponent
};