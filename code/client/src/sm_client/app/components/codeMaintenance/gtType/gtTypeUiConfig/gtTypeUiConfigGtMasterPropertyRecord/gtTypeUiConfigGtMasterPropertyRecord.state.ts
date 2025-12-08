// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { GtMasterPropertyRecordComponent } from "src/sm_client/app/components/codeMaintenance/gtMaster/gtMasterPropertyRecord/gtMasterPropertyRecord.component";

export const gtTypeUiConfigGtMasterPropertyRecordRoute: Route = {
  path: 'propertyrecord',
  component: GtMasterPropertyRecordComponent
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.gttype.gttypeuiconfig.propertyrecord"
UI-Router: url: "/propertyrecord"
Angular Router: path: "propertyrecord"
*/