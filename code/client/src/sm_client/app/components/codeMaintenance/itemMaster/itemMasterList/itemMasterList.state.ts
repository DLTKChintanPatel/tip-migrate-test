// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ItemMasterList } from './itemMasterList.component';

export const itemMasterListRoute: Route = {
  path: 'itemmasterlist',
  component: ItemMasterList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.itemmaster.itemmasterlist"
UI-Router: url: "/itemmasterlist"
Angular Router: path: "itemmasterlist"
*/