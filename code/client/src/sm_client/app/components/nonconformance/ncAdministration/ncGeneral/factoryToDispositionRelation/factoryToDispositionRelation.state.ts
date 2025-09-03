// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { FactoryToDispositionRelation } from "./factoryToDispositionRelation.component";

  name: "app.factorytodispositionrelation",
  url: "/factorytodispositionrelation",
  component: FactoryToDispositionRelation;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'factorytodispositionrelation',
//   loadComponent: () => import('./factorytodispositionrelation.component').then(m => m.FactoryToDispositionRelation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/factorytodispositionrelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('factoryToDispositionRelation')]);