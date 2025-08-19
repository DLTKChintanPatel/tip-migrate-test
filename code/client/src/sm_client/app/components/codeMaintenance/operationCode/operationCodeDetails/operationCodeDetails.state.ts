// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { OperationCodeDetailsComponent } from './operationCodeDetails.component';

export const operationCodeDetailsRoute: Route = {
  path: 'operationcodedetails',
  component: OperationCodeDetailsComponent
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.operationcode.operationcodedetails"
UI-Router: url: "/operationcodedetails"
Angular Router: path: "operationcodedetails"
*/