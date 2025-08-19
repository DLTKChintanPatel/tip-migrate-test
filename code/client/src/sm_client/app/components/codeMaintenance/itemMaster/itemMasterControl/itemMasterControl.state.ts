// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { ItemMasterControl } from './itemMasterControl.component';

export const itemMasterControlRoute: Route = {
  path: 'itemmastercontrol',
  component: ItemMasterControl
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.itemmaster.itemmastercontrol"
UI-Router: url: "/itemmastercontrol"
Angular Router: path: "itemmastercontrol"
*/