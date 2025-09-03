// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ContractToProgramRelationQuery} from './contractToProgramRelationQuery.component';

  name: "app.contracttoprogramrelation.contracttoprogramrelationquery",
  url: "/contracttoprogramrelationquery",
  component: ContractToProgramRelationQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'contracttoprogramrelationquery',
//   loadComponent: () => import('./contracttoprogramrelationquery.component').then(m => m.ContractToProgramRelationQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/contracttoprogramrelationquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('contractToProgramRelationQuery')]);