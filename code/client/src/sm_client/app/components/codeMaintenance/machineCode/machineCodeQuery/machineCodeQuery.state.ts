// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { MachineCodeQuery } from './machineCodeQuery.component';

export const machineCodeQueryRoute: Route = {
  path: 'machinecodequery',
  component: MachineCodeQuery
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.machinecode.machinecodequery"
UI-Router: url: "/machinecodequery"
Angular Router: path: "machinecodequery"
*/