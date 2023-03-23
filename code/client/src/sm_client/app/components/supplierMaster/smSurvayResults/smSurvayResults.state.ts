import { Ng2StateDeclaration } from "@uirouter/angular";
import { SmSurvayResultsComponent } from "./smSurvayResults.component";

export const smSurvayResultsState: Ng2StateDeclaration = {
    name: "app.suppliermaster.smsurvayresults",
    url: "/smsurvayresults",
    component: SmSurvayResultsComponent
  };