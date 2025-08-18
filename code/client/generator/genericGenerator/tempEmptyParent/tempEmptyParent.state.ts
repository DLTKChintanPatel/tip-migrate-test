// MIGRATION: UI-Router state temporarily disabled during Angular Router migration
// This state will be converted to Angular Router route configuration

// Original UI-Router state:
/*
import { Ng2StateDeclaration } from "@uirouter/angular";
import { TempEmptyParent } from "./tempEmptyParent.component";

export const tempEmptyParentState : Ng2StateDeclaration = {
    /** Modify @name and @url to state and URL required. Present in controller (parent level) or app.controller.js */
    name: 'app.tempemptyparent',
    url: '/tempemptyparent',
    component: TempEmptyParent,
    /** remove abstract: true if single page module. */
    abstract: true
}*/

// TODO: Convert to Angular Router route in centralized routing configuration
