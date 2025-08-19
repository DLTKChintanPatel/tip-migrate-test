// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { InspectionLevelFormView } from './inspectionLevelFormView.component';

export const inspectionLevelFormViewRoute: Route = {
  path: 'inspectionlevelformview',
  component: InspectionLevelFormView
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.inspectionlevel.inspectionlevelformview"
UI-Router: url: "/inspectionlevelformview"
Angular Router: path: "inspectionlevelformview"
*/