// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiMasterRelationQuery} from './riMasterRelationQuery.component';

  name: "app.rimasterrelation.rimasterrelationquery",
  url: "/rimasterrelationquery",
  component: RiMasterRelationQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rimasterrelationquery',
//   loadComponent: () => import('./rimasterrelationquery.component').then(m => m.RiMasterRelationQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rimasterrelationquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riMasterRelationQuery')]);