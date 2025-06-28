import { Ng2StateDeclaration } from "@uirouter/angular";
import { ChLetterType } from "./chLetterType.component";

export const chLetterTypeState : Ng2StateDeclaration = {
    /** Modify @name and @url to state and URL required. Present in controller (parent level) or app.controller.js */
    name: 'app.chlettertype',
    url: '/chlettertype',
    component: ChLetterType,
    /** remove abstract: true if single page module. */
    abstract: true
}