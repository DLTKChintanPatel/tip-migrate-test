// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { GtMasterCalibrationComponent } from "src/sm_client/app/components/codeMaintenance/gtMaster/gtMasterCalibration/gtMasterCalibration.component";

export const gtTypeUiConfigGtMasterCalibrationRoute: Route = {
  path: 'calibration',
  component: GtMasterCalibrationComponent
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.gttype.gttypeuiconfig.calibration"
UI-Router: url: "/calibration"
Angular Router: path: "calibration"
*/