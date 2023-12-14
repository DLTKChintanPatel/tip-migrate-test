import {Ng2StateDeclaration} from "@uirouter/angular";
import { ChEvaluationComponent } from "./chEvaluation.component";
export const chEvaluationState: Ng2StateDeclaration = {
  name: "app.complainthandling.chevaluation",
  url: "/chevaluation",
  component: ChEvaluationComponent,
  params: {
    "autoDisplayPopup83": false,
  }
};