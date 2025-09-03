// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {FactoryToDefectRelation} from './factoryToDefectRelation.component';

  name: "app.factorytodefectrelation";
  url: "/factorytodefectrelation";
  component: FactoryToDefectRelation,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'factorytodefectrelation',
//   loadComponent: () => import('./factorytodefectrelation.component').then(m => m.FactoryToDefectRelation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/factorytodefectrelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('factoryToDefectRelation')]);