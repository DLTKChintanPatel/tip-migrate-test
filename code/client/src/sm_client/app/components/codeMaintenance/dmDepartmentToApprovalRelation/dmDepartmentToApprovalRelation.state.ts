// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DmDepartmentToApprovalRelation } from './dmDepartmentToApprovalRelation.component';

export const dmDepartmentToApprovalRelationRoute: Route = {
  path: 'dmdepartmenttoapprovalrelation',
  component: DmDepartmentToApprovalRelation,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.dmdepartmenttoapprovalrelation"
UI-Router: url: "/dmdepartmenttoapprovalrelation"
UI-Router: abstract: true
Angular Router: path: "dmdepartmenttoapprovalrelation" with children array
*/