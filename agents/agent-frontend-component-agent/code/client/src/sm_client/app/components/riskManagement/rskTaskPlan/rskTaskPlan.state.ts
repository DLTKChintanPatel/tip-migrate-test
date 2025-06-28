import {Ng2StateDeclaration} from "@uirouter/angular";
import { RskTaskPlanComponent } from "./rskTaskPlan.component";

export const rskTaskPlanState: Ng2StateDeclaration = {
  name: "app.riskmanagement.rsktaskplan",
  url: "/rsktaskplan",
  component: RskTaskPlanComponent
};