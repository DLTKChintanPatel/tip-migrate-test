import {Ng2StateDeclaration} from "@uirouter/angular";
import { NcTaskPlanComponent } from "./ncTaskPlan.component";

export const NcTaskPlanState: Ng2StateDeclaration = {
  name: "app.nonconformance.nctaskplan",
  url: "/nctaskplan",
  component: NcTaskPlanComponent,
  params: {
    "currentLetter":    null,
    "fromState":        null,
    "lineNumber":       null,
    "recordIsViewOnly": null,
    "currentNumber":    null,
    "currentDisp":      null,
  }
};