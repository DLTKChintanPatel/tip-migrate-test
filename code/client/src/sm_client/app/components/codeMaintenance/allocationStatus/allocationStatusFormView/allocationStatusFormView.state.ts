// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AllocationStatusFormView} from './allocationStatusFormView.component';

  name: "app.codemaintenance.allocationstatus.allocationstatusformview",
  url: "/allocationstatusformview",
  component: AllocationStatusFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'allocationstatusformview',
//   loadComponent: () => import('./allocationstatusformview.component').then(m => m.AllocationStatusFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/allocationstatusformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('allocationStatusFormView')]);