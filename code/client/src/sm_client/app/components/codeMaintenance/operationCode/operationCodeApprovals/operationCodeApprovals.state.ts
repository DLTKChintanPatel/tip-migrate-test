// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { OperationCodeApprovalsComponent } from './operationCodeApprovals.component';

export const operationCodeApprovalsRoute: Route = {
  path: 'operationcodeapprovals',
  component: OperationCodeApprovalsComponent
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.operationcode.operationcodeapprovals"
UI-Router: url: "/operationcodeapprovals"
Angular Router: path: "operationcodeapprovals"
*/