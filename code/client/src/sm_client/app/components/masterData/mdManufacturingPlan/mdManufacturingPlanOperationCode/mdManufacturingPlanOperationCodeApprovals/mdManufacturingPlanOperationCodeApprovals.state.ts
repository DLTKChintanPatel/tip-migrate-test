// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { OperationCodeApprovalsComponent } from "src/sm_client/app/components/codeMaintenance/operationCode/operationCodeApprovals/operationCodeApprovals.component";

  name: "app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode.mdmanufacturingplanoperationcodeapprovals",
  url: "/mdmanufacturingplanoperationcodeapprovals",
  component: OperationCodeApprovalsComponent,
  params: {
    "moduleName":       'SFE',
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'mdmanufacturingplanoperationcodeapprovals',
//   loadComponent: () => import('./mdmanufacturingplanoperationcodeapprovals.component').then(m => m.OperationCodeApprovalsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/mdmanufacturingplanoperationcodeapprovals'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('mdManufacturingPlanOperationCodeApprovals')])