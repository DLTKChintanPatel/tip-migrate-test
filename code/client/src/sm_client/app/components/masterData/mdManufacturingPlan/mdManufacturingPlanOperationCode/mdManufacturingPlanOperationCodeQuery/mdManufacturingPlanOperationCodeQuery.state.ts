// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { OperationCodeQueryComponent } from "src/sm_client/app/components/codeMaintenance/operationCode/operationCodeQuery/operationCodeQuery.component";

  name: "app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodequery",
  url: "/mdmanufacturingplanoperationcodequery",
  component: OperationCodeQueryComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'mdmanufacturingplanoperationcodequery',
//   loadComponent: () => import('./mdmanufacturingplanoperationcodequery.component').then(m => m.OperationCodeQueryComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/mdmanufacturingplanoperationcodequery'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('mdManufacturingPlanOperationCodeQuery')])