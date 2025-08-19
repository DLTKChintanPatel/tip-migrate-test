// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { IndustrialSecurityClassificationList } from './industrialSecurityClassificationList.component';

export const industrialSecurityClassificationListRoute: Route = {
  path: 'industrialsecurityclassificationlist',
  component: IndustrialSecurityClassificationList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.industrialsecurityclassification.industrialsecurityclassificationlist"
UI-Router: url: "/industrialsecurityclassificationlist"
Angular Router: path: "industrialsecurityclassificationlist"
*/