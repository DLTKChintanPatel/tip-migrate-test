// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { GtMasterToolStatusComponent } from "src/sm_client/app/components/codeMaintenance/gtMaster/gtMasterToolStatus/gtMasterToolStatus.component";

export const gtTypeUiConfigGtMasterMasterToolStatusRoute: Route = {
  path: 'toolstatus',
  component: GtMasterToolStatusComponent
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.gttype.gttypeuiconfig.toolstatus"
UI-Router: url: "/toolstatus"
Angular Router: path: "toolstatus"
*/