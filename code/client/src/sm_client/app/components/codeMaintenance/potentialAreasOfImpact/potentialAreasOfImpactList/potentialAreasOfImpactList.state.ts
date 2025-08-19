// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { PotentialAreasOfImpactList } from './potentialAreasOfImpactList.component';

export const potentialAreasOfImpactListRoute: Route = {
  path: 'potentialareasofimpactlist',
  component: PotentialAreasOfImpactList
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.potentialareasofimpact.potentialareasofimpactlist"
UI-Router: url: "/potentialareasofimpactlist"
Angular Router: path: "potentialareasofimpactlist"
*/