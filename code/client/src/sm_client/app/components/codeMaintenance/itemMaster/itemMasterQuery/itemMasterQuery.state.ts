// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ItemMasterQuery } from './itemMasterQuery.component';

export const itemMasterQueryRoute: Route = {
  path: 'itemmasterquery',
  component: ItemMasterQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.itemmaster.itemmasterquery"
UI-Router: url: "/itemmasterquery"
Angular Router: path: "itemmasterquery"
*/