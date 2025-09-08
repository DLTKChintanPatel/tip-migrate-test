// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ContractToProgramRelationProgramCode} from './contractToProgramRelationProgramCode.component';

  name: "app.contracttoprogramrelation.contracttoprogramrelationprogramcode",
  url: "/contracttoprogramrelationprogramcode",
  component: ContractToProgramRelationProgramCode
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.convertStateToRoute(stateName)

// Angular Router equivalent:
// {
//   path: 'contracttoprogramrelationprogramcode',
//   loadComponent: () => import('./contracttoprogramrelationprogramcode.component').then(m => m.ContractToProgramRelationProgramCode),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/contracttoprogramrelationprogramcode'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.convertStateToRoute('contractToProgramRelationProgramCode')])