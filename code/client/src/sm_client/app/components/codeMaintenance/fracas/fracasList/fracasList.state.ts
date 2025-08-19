// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { FracasList } from './fracasList.component';

export const fracasListRoute: Route = {
  path: 'fracaslist',
  component: FracasList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.fracas.fracaslist"
UI-Router: url: "/fracaslist"
Angular Router: path: "fracaslist"
*/