import { Ng2StateDeclaration } from "@uirouter/angular";
import { CmReports } from "./cmReports.component";

export const cmReportsState : Ng2StateDeclaration = {
    /** Modify @name and @url to state and URL required. Present in controller (parent level) or app.controller.js */
    name: 'app.cmreports',
    url: '/cmreports',
    component: CmReports
}