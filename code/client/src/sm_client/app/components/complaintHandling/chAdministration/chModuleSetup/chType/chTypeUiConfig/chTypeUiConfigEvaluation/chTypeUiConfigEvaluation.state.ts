import { Ng2StateDeclaration } from "@uirouter/angular";
import { ChEvaluationComponent } from "src/sm_client/app/components/complaintHandling/chEvaluation/chEvaluation.component";

export const chTypeUiConfigEvaluationState: Ng2StateDeclaration = { 
  name: "app.chtype.chtypeuiconfig.evaluation",
  url: "/evaluation",
  component: ChEvaluationComponent,
};