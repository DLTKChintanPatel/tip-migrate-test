// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ItemMasterIntegration } from './itemMasterIntegration.component';

export const itemMasterIntegrationRoute: Route = {
  path: 'itemmasterintegration',
  component: ItemMasterIntegration
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.itemmaster.itemmasterintegration"
UI-Router: url: "/itemmasterintegration"
Angular Router: path: "itemmasterintegration"
*/