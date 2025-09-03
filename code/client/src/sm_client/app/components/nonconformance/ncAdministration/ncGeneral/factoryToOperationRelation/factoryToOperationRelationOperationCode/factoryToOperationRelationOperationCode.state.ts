// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {FactoryToOperationRelationOperationCode} from './factoryToOperationRelationOperationCode.component';

  name: "app.factorytooperationrelation.factorytooperationrelationoperationcode",
  url: "/factorytooperationrelationoperationcode",
  component: FactoryToOperationRelationOperationCode
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'factorytooperationrelationoperationcode',
//   loadComponent: () => import('./factorytooperationrelationoperationcode.component').then(m => m.FactoryToOperationRelationOperationCode),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/factorytooperationrelationoperationcode']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('factoryToOperationRelationOperationCode')]);