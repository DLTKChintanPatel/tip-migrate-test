import { Ng2StateDeclaration } from "@uirouter/angular";
import { RskReports } from "./rskReports.component";

export const rskReportsState : Ng2StateDeclaration = {
    /** Modify @name and @url to state and URL required. Present in controller (parent level) or app.controller.js */
    name: 'app.rskreports',
    url: '/rskreports',
    component: RskReports
}