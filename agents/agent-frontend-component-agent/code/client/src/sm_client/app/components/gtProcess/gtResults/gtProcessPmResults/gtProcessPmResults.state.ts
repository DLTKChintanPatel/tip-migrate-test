import { Ng2StateDeclaration } from "@uirouter/angular";
import { GtProcessPmResultsComponent } from "./gtProcessPmResults.component";

export const gtProcessPmResultsState: Ng2StateDeclaration = {
    name: 'app.gtprocess.gtprocesspmresults',
    url: '/gtprocesspmresults',
    component: GtProcessPmResultsComponent
}