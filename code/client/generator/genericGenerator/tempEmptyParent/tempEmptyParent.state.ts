// MIGRATION: UI-Router state converted to Angular Router route
// Original UI-Router state: app.tempemptyparent -> /tempemptyparent

import { Route } from '@angular/router';
import { TempEmptyParent } from "./tempEmptyParent.component";

export const tempEmptyParentRoute: Route = {
    path: "tempemptyparent",
    component: TempEmptyParent,
    children: [] // Parent route for child routes
};

// Migration completed: Converted from UI-Router Ng2StateDeclaration to Angular Router Route
// Note: abstract: true converted to parent route with children array
