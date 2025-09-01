// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { OperationCodeDefectRelationComponent } from "src/sm_client/app/components/codeMaintenance/operationCode/operationCodeDefectRelation/operationCodeDefectRelation.component";

  name: "app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedefectcoderelation",
  url: "/mdmanufacturingplanoperationcodedefectcoderelation",
  component: OperationCodeDefectRelationComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'mdmanufacturingplanoperationcodedefectcoderelation',
//   loadComponent: () => import('./mdmanufacturingplanoperationcodedefectcoderelation.component').then(m => m.OperationCodeDefectRelationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/mdmanufacturingplanoperationcodedefectcoderelation'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('mdManufacturingPlanOperationCodeDefectCodeRelation')])