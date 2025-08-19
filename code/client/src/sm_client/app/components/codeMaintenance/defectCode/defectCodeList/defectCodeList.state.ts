// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { DefectCodeList } from './defectCodeList.component';

export const defectCodeListRoute: Route = {
  path: 'defectcodelist',
  component: DefectCodeList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.defectcode.defectcodelist"
UI-Router: url: "/defectcodelist"
Angular Router: path: "defectcodelist"
*/