import { Ng2StateDeclaration } from "@uirouter/angular";
import { AngularPartGroup } from "./angularPartGroup.component";

export const angularPartGroupState : Ng2StateDeclaration = {
    /** Modify @name and @url to state and URL required. Present in controller (parent level) or app.controller.js */
    name: 'app.angularpartgroup',
    url: '/angularpartgroup',
    component: AngularPartGroup,
    /** remove abstract: true if single page module. */
    abstract: true
}