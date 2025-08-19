// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { OperationCodeQueryComponent } from './operationCodeQuery.component';

export const operationCodeQueryRoute: Route = {
  path: 'operationcodequery',
  component: OperationCodeQueryComponent
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.operationcode.operationcodequery"
UI-Router: url: "/operationcodequery"
Angular Router: path: "operationcodequery"
*/