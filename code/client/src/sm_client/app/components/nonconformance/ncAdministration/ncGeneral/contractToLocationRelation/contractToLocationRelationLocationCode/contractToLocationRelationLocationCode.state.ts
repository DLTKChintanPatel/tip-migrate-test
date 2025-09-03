// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ContractToLocationRelationLocationCode} from './contractToLocationRelationLocationCode.component';

  name: "app.contracttolocationrelation.contracttolocationrelationlocationcode";
  url: "/contracttolocationrelationlocationcode";
  component: ContractToLocationRelationLocationCode
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'contracttolocationrelationlocationcode',
//   loadComponent: () => import('./contracttolocationrelationlocationcode.component').then(m => m.ContractToLocationRelationLocationCode),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/contracttolocationrelationlocationcode']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('contractToLocationRelationLocationCode')]);