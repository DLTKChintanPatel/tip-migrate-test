import { Ng2StateDeclaration } from "@uirouter/angular";
import { ApqReports } from "./apqReports.component";

export const apqReportsState : Ng2StateDeclaration = {
    /** Modify @name and @url to state and URL required. Present in controller (parent level) or app.controller.js */
    name: 'app.apqreports',
    url: '/apqreports',
    component: ApqReports
}