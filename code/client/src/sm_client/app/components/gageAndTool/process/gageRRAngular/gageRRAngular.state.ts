import { Ng2StateDeclaration } from "@uirouter/angular";
import { GageRRAngular } from "./gageRRAngular.component";

export const gageRRAngularState : Ng2StateDeclaration = {
    /** Modify @name and @url to state and URL required. Present in controller (parent level) or app.controller.js */
    name: 'app.gagerrangular',
    url: '/gagerrangular',
    component: GageRRAngular,
    /** remove abstract: true if single page module. */
    abstract: true
}