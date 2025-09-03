// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {QualitativeIndicatorQuery} from './qualitativeIndicatorQuery.component';

  name: "app.codemaintenance.qualitativeindicator.qualitativeindicatorquery";
  url: "/qualitativeindicatorquery";
  component: QualitativeIndicatorQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'qualitativeindicatorquery',
//   loadComponent: () => import('./qualitativeindicatorquery.component').then(m => m.QualitativeIndicatorQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/qualitativeindicatorquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('qualitativeIndicatorQuery')]);