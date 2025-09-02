// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { DeviceApproval } from "../../../traceableConfiguration/deviceApproval/deviceApproval.component";

  name: 'app.shopfloorexecution.sfetraceableconfiguration.sfedeviceapproval',
  url:  '/sfedeviceapproval',
  component: DeviceApproval,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfedeviceapproval',
//   loadComponent: () => import('./sfetcdeviceapproval.component').then(m => m.DeviceApproval),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfedeviceapproval']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeTcDeviceApproval')]);