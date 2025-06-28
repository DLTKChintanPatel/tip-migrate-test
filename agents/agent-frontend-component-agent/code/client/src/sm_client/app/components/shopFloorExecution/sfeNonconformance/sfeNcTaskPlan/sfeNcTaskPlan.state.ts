import { Ng2StateDeclaration } from "@uirouter/angular";
import { NcTaskPlanComponent } from "../../../nonconformance/ncTaskPlan/ncTaskPlan.component";

export const sfeNcTaskPlanState: Ng2StateDeclaration = {
  name: 'app.shopfloorexecution.sfenonconformance.sfenctaskplan',
  url:  '/sfenctaskplan',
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