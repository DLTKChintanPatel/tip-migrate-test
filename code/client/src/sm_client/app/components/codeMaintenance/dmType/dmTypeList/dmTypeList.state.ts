// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DmTypeList } from './dmTypeList.component';

export const dmTypeListRoute: Route = {
  path: 'dmtypelist',
  component: DmTypeList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.dmtype.dmtypelist"
UI-Router: url: "/dmtypelist"
Angular Router: path: "dmtypelist"
*/