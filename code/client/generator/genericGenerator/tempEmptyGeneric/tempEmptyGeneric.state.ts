// MIGRATION: UI-Router state converted to Angular Router route
// Original UI-Router state: app.tempemptyparent.tempemptygeneric -> /tempemptygeneric

import { Route } from '@angular/router';
import { TempEmptyGeneric } from "./tempEmptyGeneric.component";

export const tempEmptyGenericRoute: Route = {
    path: "tempemptygeneric",
    component: TempEmptyGeneric
};

// Migration completed: Converted from UI-Router Ng2StateDeclaration to Angular Router Route
// Original nested state: app.tempemptyparent.tempemptygeneric
