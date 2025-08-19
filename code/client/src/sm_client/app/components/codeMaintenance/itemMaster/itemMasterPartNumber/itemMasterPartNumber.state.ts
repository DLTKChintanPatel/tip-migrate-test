// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ItemMasterPartNumber } from './itemMasterPartNumber.component';

export const itemMasterPartNumberRoute: Route = {
  path: 'itemmasterpartnumber',
  component: ItemMasterPartNumber
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.itemmaster.itemmasterpartnumber"
UI-Router: url: "/itemmasterpartnumber"
Angular Router: path: "itemmasterpartnumber"
*/