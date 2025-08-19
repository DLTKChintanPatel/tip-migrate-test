// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { OperationCodeListComponent } from './operationCodeList.component';

export const operationCodeListRoute: Route = {
  path: 'operationcodelist',
  component: OperationCodeListComponent
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.operationcode.operationcodelist"
UI-Router: url: "/operationcodelist"
Angular Router: path: "operationcodelist"
*/