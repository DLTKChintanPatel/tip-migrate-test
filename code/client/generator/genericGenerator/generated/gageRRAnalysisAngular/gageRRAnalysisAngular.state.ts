import { Ng2StateDeclaration } from "@uirouter/angular";
import { GageRRAnalysisAngular } from "./gageRRAnalysisAngular.component";

export const gageRRAnalysisAngularState : Ng2StateDeclaration = {
    /** Modify @name and @url to state and URL required. Present in controller (parent level) or app.controller.js */
    name: 'app.gagerranalysisangular',
    url: '/gagerranalysisangular',
    component: GageRRAnalysisAngular,
    /** remove abstract: true if single page module. */
    abstract: true
}