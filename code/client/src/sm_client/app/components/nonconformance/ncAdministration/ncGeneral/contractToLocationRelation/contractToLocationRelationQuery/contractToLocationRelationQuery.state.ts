// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ContractToLocationRelationQuery} from './contractToLocationRelationQuery.component';

  name: "app.contracttolocationrelation.contracttolocationrelationquery";
  url: "/contracttolocationrelationquery";
  component: ContractToLocationRelationQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'contracttolocationrelationquery',
//   loadComponent: () => import('./contracttolocationrelationquery.component').then(m => m.ContractToLocationRelationQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/contracttolocationrelationquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('contractToLocationRelationQuery')]);