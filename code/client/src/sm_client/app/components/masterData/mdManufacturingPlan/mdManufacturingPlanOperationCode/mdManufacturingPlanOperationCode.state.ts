// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { OperationCodeComponent } from "src/sm_client/app/components/codeMaintenance/operationCode/operationCode.component";

  name: "app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode",
  url: "/mdmanufacturingplanoperationcode",
  component: OperationCodeComponent,
  abstract: true,
};

*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'mdmanufacturingplanoperationcode',
//   loadComponent: () => import('./mdmanufacturingplanoperationcode.component').then(m => m.OperationCodeComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/mdmanufacturingplanoperationcode'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('mdManufacturingPlanOperationCode')])