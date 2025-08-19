// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { PreventionControlList } from './preventionControlList.component';

export const preventionControlListRoute: Route = {
  path: 'preventioncontrollist',
  component: PreventionControlList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.preventioncontrol.preventioncontrollist"
UI-Router: url: "/preventioncontrollist"
Angular Router: path: "preventioncontrollist"
*/