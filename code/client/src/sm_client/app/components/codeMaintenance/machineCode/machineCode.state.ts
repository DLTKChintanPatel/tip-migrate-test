// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { MachineCode } from './machineCode.component';

export const machineCodeRoute: Route = {
  path: 'machinecode',
  component: MachineCode,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.machinecode"
UI-Router: url: "/machinecode"
UI-Router: abstract: true
Angular Router: path: "machinecode" with children array
*/