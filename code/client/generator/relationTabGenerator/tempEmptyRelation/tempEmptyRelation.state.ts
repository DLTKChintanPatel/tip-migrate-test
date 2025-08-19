// MIGRATION: UI-Router state converted to Angular Router route
// Original UI-Router state: app.tempemptyparent.tempemptyrelationparent.tempemptyrelation -> /tempemptyrelation

import { Route } from '@angular/router';
import { TempEmptyRelation } from './tempEmptyRelation.component';

export const tempEmptyRelationRoute: Route = {
  path: "tempemptyrelation",
  component: TempEmptyRelation
};

// Migration completed: Converted from UI-Router Ng2StateDeclaration to Angular Router Route
// Original nested state: app.tempemptyparent.tempemptyrelationparent.tempemptyrelation
