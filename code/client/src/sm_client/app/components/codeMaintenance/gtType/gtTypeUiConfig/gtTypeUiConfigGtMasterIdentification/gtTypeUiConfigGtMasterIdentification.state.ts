// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { GtMasterIdentificationComponent } from "src/sm_client/app/components/codeMaintenance/gtMaster/gtMasterIdentification/gtMasterIdentification.component";

export const gtTypeUiConfigGtMasterIdentificationRoute: Route = {
  path: 'identification',
  component: GtMasterIdentificationComponent
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.gttype.gttypeuiconfig.identification"
UI-Router: url: "/identification"
Angular Router: path: "identification"
*/