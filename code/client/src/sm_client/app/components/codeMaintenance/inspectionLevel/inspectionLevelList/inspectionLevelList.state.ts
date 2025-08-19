// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { InspectionLevelList } from './inspectionLevelList.component';

export const inspectionLevelListRoute: Route = {
  path: 'inspectionlevellist',
  component: InspectionLevelList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.inspectionlevel.inspectionlevellist"
UI-Router: url: "/inspectionlevellist"
Angular Router: path: "inspectionlevellist"
*/