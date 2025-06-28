import { Ng2StateDeclaration } from "@uirouter/angular";
import { GageRRSummary } from "./gageRRSummary.component";

export const gageRRSummaryState : Ng2StateDeclaration = {
    name: 'app.gagerr.gagerranalysis.gagerrsummary',
    url: '/gagerrsummary',
    component: GageRRSummary,
}