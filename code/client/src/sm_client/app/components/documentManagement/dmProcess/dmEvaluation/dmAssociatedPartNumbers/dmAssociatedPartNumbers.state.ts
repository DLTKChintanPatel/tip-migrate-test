// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { DmAssociatedPartNumbers } from './dmAssociatedPartNumbers.component';

  name: "app.documentmanagement.dmprocess.dmevaluation.dmassociatedpartnumbers",
  url: "/dmassociatedpartnumbers",
  component: DmAssociatedPartNumbers,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'dmassociatedpartnumbers',
//   loadComponent: () => import('./dmassociatedpartnumbers.component').then(m => m.DmAssociatedPartNumbers),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/dmassociatedpartnumbers'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('dmAssociatedPartNumbers')])