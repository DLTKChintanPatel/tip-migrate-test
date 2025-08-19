// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { InventoryStatus } from './inventoryStatus.component';

export const inventoryStatusRoute: Route = {
  path: 'inventorystatus',
  component: InventoryStatus,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.inventorystatus"
UI-Router: url: "/inventorystatus"
UI-Router: abstract: true
Angular Router: path: "inventorystatus" with children array
*/