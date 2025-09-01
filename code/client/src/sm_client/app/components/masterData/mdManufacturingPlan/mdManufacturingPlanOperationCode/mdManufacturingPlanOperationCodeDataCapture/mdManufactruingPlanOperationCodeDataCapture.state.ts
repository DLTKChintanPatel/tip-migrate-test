// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { OperationCustomDataCaptureComponent } from "src/sm_client/app/components/codeMaintenance/operationCode/operationCustomDataCapture/operationCustomDataCapture.component";

  name: "app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodedatacapture",
  url: "/mdmanufacturingplanoperationcodedatacapture",
  component: OperationCustomDataCaptureComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'mdmanufacturingplanoperationcodedatacapture',
//   loadComponent: () => import('./mdmanufacturingplanoperationcodedatacapture.component').then(m => m.OperationCustomDataCaptureComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/mdmanufacturingplanoperationcodedatacapture'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('mdManufacturingPlanOperationCodeDataCapture')])