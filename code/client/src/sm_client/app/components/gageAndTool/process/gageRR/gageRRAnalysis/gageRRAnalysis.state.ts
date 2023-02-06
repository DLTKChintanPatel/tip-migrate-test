import { Ng2StateDeclaration } from "@uirouter/angular";
import { GageRRAnalysis } from "./gageRRAnalysis.component";

export const gageRRAnalysisState : Ng2StateDeclaration = {
    name: 'app.gagerr.gagerranalysis',
    url: '/gagerranalysis',
    component: GageRRAnalysis,
    abstract: true
}