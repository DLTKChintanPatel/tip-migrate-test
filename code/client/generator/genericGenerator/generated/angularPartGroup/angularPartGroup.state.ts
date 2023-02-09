import { Ng2StateDeclaration } from "@uirouter/angular";
import { PartGroup } from "./partGroup.component";

export const partGroupState : Ng2StateDeclaration = {
    /** Modify @name and @url to state and URL required. Present in controller (parent level) or app.controller.js */
    name: 'app.partgroup',
    url: '/partgroup',
    component: PartGroup,
    /** remove abstract: true if single page module. */
    abstract: true
}