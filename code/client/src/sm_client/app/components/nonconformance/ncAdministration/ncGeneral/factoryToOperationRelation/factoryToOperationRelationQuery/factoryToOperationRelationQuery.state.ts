// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {FactoryToOperationRelationQuery} from './factoryToOperationRelationQuery.component';

  name: "app.factorytooperationrelation.factorytooperationrelationquery";
  url: "/factorytooperationrelationquery";
  component: FactoryToOperationRelationQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'factorytooperationrelationquery',
//   loadComponent: () => import('./factorytooperationrelationquery.component').then(m => m.FactoryToOperationRelationQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/factorytooperationrelationquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('factoryToOperationRelationQuery')]);