// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcDiscrepancyComponent } from 'src/sm_client/app/components/nonconformance/ncDiscrepancy/ncDiscrepancy.component';

  name: "app.nctypesetup.nctypesetupuiconfig.discrepancy",
  url: "/discrepancy",
  component: NcDiscrepancyComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'discrepancy',
//   loadComponent: () => import('./nctypesetupuiconfigdiscrepancy.component').then(m => m.NcDiscrepancyComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/discrepancy']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncTypeSetupUiConfigDiscrepancy')]);