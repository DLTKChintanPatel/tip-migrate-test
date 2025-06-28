import { Ng2StateDeclaration } from "@uirouter/angular";
import { ViewMonthlyResults } from "./viewMonthlyResults.component";

export const viewMonthlyResultsState : Ng2StateDeclaration = {
    name: 'app.suppliermanagement.viewmonthlyresults',
    url: 'viewmonthlyresults',
    component: ViewMonthlyResults,
    abstract: true
}