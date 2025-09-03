// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { OperationCodeComponent } from './operationCode.component';

export const operationCodeRoute: Route = {
  path: 'operationcode',
  component: OperationCodeComponent,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.operationcode"
UI-Router: url: "/operationcode"
UI-Router: abstract: true
Angular Router: path: "operationcode" with children array
*/