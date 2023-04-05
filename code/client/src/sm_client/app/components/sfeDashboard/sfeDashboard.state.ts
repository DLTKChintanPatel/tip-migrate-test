import { Ng2StateDeclaration } from "@uirouter/angular";
import { SfeDashboard } from "./sfeDashboard.component";

export const sfeDashboardState : Ng2StateDeclaration = {
    /** Modify @name and @url to state and URL required. Present in controller (parent level) or app.controller.js */
    name: 'app.sfedashboard',
    url: '/sfedashboard',
    component: SfeDashboard
}