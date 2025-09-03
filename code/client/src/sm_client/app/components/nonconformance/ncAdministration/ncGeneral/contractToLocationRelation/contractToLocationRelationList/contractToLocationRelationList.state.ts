// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ContractToLocationRelationList} from './contractToLocationRelationList.component';

  name: "app.contracttolocationrelation.contracttolocationrelationlist";
  url: "/contracttolocationrelationlist";
  component: ContractToLocationRelationList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'contracttolocationrelationlist',
//   loadComponent: () => import('./contracttolocationrelationlist.component').then(m => m.ContractToLocationRelationList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/contracttolocationrelationlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('contractToLocationRelationList')]);