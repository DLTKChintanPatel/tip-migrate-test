import {Ng2StateDeclaration} from "@uirouter/angular";
import { ApqTaskPlanComponent } from "./apqTaskPlan.component";

export const apqTaskPlanState: Ng2StateDeclaration = {
  name: "app.advproductquality.apqtaskplan",
  url: "/apqtaskplan",
  component: ApqTaskPlanComponent
};