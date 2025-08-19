// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { MdTaskCodeQuery } from './mdTaskCodeQuery.component';

export const mdTaskCodeQueryRoute: Route = {
  path: 'mdtaskcodequery',
  component: MdTaskCodeQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.mdtaskcode.mdtaskcodequery"
UI-Router: url: "/mdtaskcodequery"
Angular Router: path: "mdtaskcodequery"
*/