// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { FactoryToDispositionRelationList } from './factoryToDispositionRelationList.component';

  name: "app.factorytodispositionrelation.factorytodispositionrelationlist";
  url: "/factorytodispositionrelationlist";
  component: FactoryToDispositionRelationList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'factorytodispositionrelationlist',
//   loadComponent: () => import('./factorytodispositionrelationlist.component').then(m => m.FactoryToDispositionRelationList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/factorytodispositionrelationlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('factoryToDispositionRelationList')]);