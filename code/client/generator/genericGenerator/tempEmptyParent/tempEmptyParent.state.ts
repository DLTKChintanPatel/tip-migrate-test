import { Ng2StateDeclaration } from "@uirouter/angular";
import { TempEmptyParent } from "./tempEmptyParent.component";

export const tempEmptyParentState : Ng2StateDeclaration = {
    /** Modify @name and @url to state and URL required. Present in controller (parent level) or app.controller.js */
    name: 'app.tempEmptyParent',
    url: '/tempEmptyParent',
    component: TempEmptyParent,
    abstract: true
}