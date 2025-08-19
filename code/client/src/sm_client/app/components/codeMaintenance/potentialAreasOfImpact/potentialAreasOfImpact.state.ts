// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { PotentialAreasOfImpact } from './potentialAreasOfImpact.component';

export const potentialAreasOfImpactRoute: Route = {
  path: 'potentialareasofimpact',
  component: PotentialAreasOfImpact,
  children: [] // Abstract state converted to parent route with children
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.potentialareasofimpact"
UI-Router: url: "/potentialareasofimpact"
UI-Router: abstract: true
Angular Router: path: "potentialareasofimpact" with children array
*/