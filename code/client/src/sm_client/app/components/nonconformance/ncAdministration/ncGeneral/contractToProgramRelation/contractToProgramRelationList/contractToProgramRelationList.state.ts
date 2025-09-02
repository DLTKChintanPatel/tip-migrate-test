// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ContractToProgramRelationList} from './contractToProgramRelationList.component';

  name: "app.contracttoprogramrelation.contracttoprogramrelationlist",
  url: "/contracttoprogramrelationlist",
  component: ContractToProgramRelationList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'contracttoprogramrelationlist',
//   loadComponent: () => import('./contracttoprogramrelationlist.component').then(m => m.ContractToProgramRelationList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/contracttoprogramrelationlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('contractToProgramRelationList')]);