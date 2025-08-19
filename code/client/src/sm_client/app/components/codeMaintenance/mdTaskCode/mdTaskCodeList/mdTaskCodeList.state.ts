// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { MdTaskCodeList } from './mdTaskCodeList.component';

export const mdTaskCodeListRoute: Route = {
  path: 'mdtaskcodelist',
  component: MdTaskCodeList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.mdtaskcode.mdtaskcodelist"
UI-Router: url: "/mdtaskcodelist"
Angular Router: path: "mdtaskcodelist"
*/