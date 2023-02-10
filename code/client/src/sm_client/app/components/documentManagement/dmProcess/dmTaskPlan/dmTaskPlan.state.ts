import {Ng2StateDeclaration} from "@uirouter/angular";
import { DmTaskPlanComponent } from "./dmTaskPlan.component";

export const dmTaskPlanState: Ng2StateDeclaration = {
  name: "app.documentmanagement.dmprocess.dmtaskplan",
  url: "/dmtaskplan",
  component: DmTaskPlanComponent,
  params: {
    "currentLetter":    null,
    "fromState":        null,
    "lineNumber":       null,
    "recordIsViewOnly": false
  }
};
