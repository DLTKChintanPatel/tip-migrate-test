// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { InventoryStatusFormView } from './inventoryStatusFormView.component';

export const inventoryStatusFormViewRoute: Route = {
  path: 'inventorystatusformview',
  component: InventoryStatusFormView
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.inventorystatus.inventorystatusformview"
UI-Router: url: "/inventorystatusformview"
Angular Router: path: "inventorystatusformview"
*/