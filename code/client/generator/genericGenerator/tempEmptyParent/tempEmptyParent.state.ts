import { Ng2StateDeclaration } from "@uirouter/angular";
import { TempEmptyParent } from "./tempEmptyParent.component";

export const tempEmptyParentState : Ng2StateDeclaration = {
    /** Modify @name and @url to state and URL required. Present in controller (parent level) or app.controller.js */
    name: 'app.tempemptyparent',
    url: '/tempEmptyParent',
    component: TempEmptyParent,
    /** remove abstract: true if single page module. */
    abstract: true
}