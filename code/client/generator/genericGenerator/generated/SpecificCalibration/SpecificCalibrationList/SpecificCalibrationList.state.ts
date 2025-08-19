// MIGRATION: UI-Router state converted to Angular Router route
// Original UI-Router state: app.specificcalibration.specificcalibrationlist -> /specificcalibrationlist

import { Route } from '@angular/router';
import { SpecificCalibrationList } from "./SpecificCalibrationList.component";

export const specificCalibrationListRoute: Route = {
    path: "specificcalibrationlist",
    component: SpecificCalibrationList
};

// Migration completed: Converted from UI-Router Ng2StateDeclaration to Angular Router Route
// Original nested state: app.specificcalibration.specificcalibrationlist
