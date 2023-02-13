import { Ng2StateDeclaration } from "@uirouter/angular";
import { ViewMonthlyResults } from "./viewMonthlyResults.component";

export const viewMonthlyResultsState : Ng2StateDeclaration = {
    /** Modify @name and @url to state and URL required. Present in controller (parent level) or app.controller.js */
    name: 'app.suppliermanagement.angularviewmonthlyresults',
    url: '/angularviewmonthlyresults',
    component: ViewMonthlyResults,
    /** remove abstract: true if single page module. */
    abstract: true
}