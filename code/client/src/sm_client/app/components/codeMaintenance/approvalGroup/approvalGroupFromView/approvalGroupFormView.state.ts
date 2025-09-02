// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ApprovalGroupFormViewComponent } from "./approvalGroupFormView.component";

  name: "app.approvalgroup.approvalgroupformview",
  url: "/approvalgroupformview",
  component: ApprovalGroupFormViewComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'approvalgroupformview',
//   loadComponent: () => import('./approvalgroupformview.component').then(m => m.ApprovalGroupFormViewComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/approvalgroupformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('approvalGroupFormView')]);