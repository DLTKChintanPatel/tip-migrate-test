// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { MachineCodeFormView } from './machineCodeFormView.component';

export const machineCodeFormViewRoute: Route = {
  path: 'machinecodeformview',
  component: MachineCodeFormView
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.machinecode.machinecodeformview"
UI-Router: url: "/machinecodeformview"
Angular Router: path: "machinecodeformview"
*/