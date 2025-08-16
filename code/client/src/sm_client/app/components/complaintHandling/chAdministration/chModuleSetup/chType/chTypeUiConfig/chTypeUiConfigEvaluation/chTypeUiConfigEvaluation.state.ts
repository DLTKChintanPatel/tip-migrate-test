import { Ng2StateDeclaration } from "@uirouter/angular";
import { ChEvaluationComponent } from "../../../../../chEvaluation/chEvaluation.component";

export const chTypeUiConfigEvaluationState: Ng2StateDeclaration = { 
  name: "app.chtype.chtypeuiconfig.evaluation",
  url: "/evaluation",
  component: ChEvaluationComponent,
};