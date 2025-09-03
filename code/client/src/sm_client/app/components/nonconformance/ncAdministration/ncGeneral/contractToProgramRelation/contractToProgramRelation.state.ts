// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ContractToProgramRelation} from './contractToProgramRelation.component';

  name: "app.contracttoprogramrelation",
  url: "/contracttoprogramrelation",
  component: ContractToProgramRelation,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'contracttoprogramrelation',
//   loadComponent: () => import('./contracttoprogramrelation.component').then(m => m.ContractToProgramRelation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/contracttoprogramrelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('contractToProgramRelation')]);