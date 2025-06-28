import { Ng2StateDeclaration } from "@uirouter/angular";
import { SmSurveyResultsComponent } from "./smSurveyResults.component";

export const smSurveyResultsState: Ng2StateDeclaration = {
    name: "app.suppliermaster.smsurveyresults",
    url: "/smsurveyresults",
    component: SmSurveyResultsComponent
  };