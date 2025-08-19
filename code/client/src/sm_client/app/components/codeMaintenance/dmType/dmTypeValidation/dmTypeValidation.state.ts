// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DmTypeValidation } from './dmTypeValidation.component';

export const dmTypeValidationRoute: Route = {
  path: 'dmtypevalidation',
  component: DmTypeValidation
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.dmtype.dmtypevalidation"
UI-Router: url: "/dmtypevalidation"
Angular Router: path: "dmtypevalidation"
*/