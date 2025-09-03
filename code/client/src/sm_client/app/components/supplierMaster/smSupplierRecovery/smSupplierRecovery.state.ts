// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SupplierRecoveryComponent } from "../../supplierManagement/supplierRecovery/supplierRecovery.component";

  name: "app.suppliermaster.smsupplierrecovery";
  url: "/smsupplierrecovery";
  component: SupplierRecoveryComponent,
  params: {
    "menuAccessKey": "SRtsSupplierRecovery7"
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'smsupplierrecovery',
//   loadComponent: () => import('./smsupplierrecovery.component').then(m => m.SupplierRecoveryComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/smsupplierrecovery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('smSupplierRecovery')]);