// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ItemMaster } from './itemMaster.component';

export const itemMasterRoute: Route = {
  path: 'itemmaster',
  component: ItemMaster,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.itemmaster"
UI-Router: url: "/itemmaster"
UI-Router: abstract: true
Angular Router: path: "itemmaster" with children array
*/