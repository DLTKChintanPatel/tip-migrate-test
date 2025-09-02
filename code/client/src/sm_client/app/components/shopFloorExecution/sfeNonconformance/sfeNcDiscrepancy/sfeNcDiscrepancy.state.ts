// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcDiscrepancyComponent } from "../../../nonconformance/ncDiscrepancy/ncDiscrepancy.component";

  name: 'app.shopfloorexecution.sfenonconformance.sfencdiscrepancy',
  url:  '/sfencdiscrepancy',
  component: NcDiscrepancyComponent,
  params: {
    ncType : null,   //Used on create of new NC
    ncsn: null,
    ncData: null
  },
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfencdiscrepancy',
//   loadComponent: () => import('./sfencdiscrepancy.component').then(m => m.NcDiscrepancyComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfencdiscrepancy']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeNcDiscrepancy')]);