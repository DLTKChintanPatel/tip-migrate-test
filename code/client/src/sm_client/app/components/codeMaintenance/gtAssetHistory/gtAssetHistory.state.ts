// MIGRATION: Converted from UI-Router to Angular Router
import { Route } from '@angular/router';
import { GtAssetHistory } from './gtAssetHistory.component';

export const gtAssetHistoryRoute: Route = {
  path: 'gtassethistory',
  component: GtAssetHistory
};

// Original UI-Router state (converted):
/*
UI-Router: name: "app.codemaintenance.gtassethistory"
UI-Router: url: "/gtassethistory"
Angular Router: path: "gtassethistory"
*/