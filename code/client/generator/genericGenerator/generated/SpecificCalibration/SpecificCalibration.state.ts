// MIGRATION: UI-Router state converted to Angular Router route
// Original UI-Router state: app.specificcalibration -> /specificcalibration

import { Route } from '@angular/router';
import { SpecificCalibration } from "./SpecificCalibration.component";

export const specificCalibrationRoute: Route = {
    path: "specificcalibration",
    component: SpecificCalibration,
    children: [] // Parent route for child routes
};

// Migration completed: Converted from UI-Router Ng2StateDeclaration to Angular Router Route
// Note: abstract: true converted to parent route with children array
