// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { InventoryStatusList } from './inventoryStatusList.component';

export const inventoryStatusListRoute: Route = {
  path: 'inventorystatuslist',
  component: InventoryStatusList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.inventorystatus.inventorystatuslist"
UI-Router: url: "/inventorystatuslist"
Angular Router: path: "inventorystatuslist"
*/