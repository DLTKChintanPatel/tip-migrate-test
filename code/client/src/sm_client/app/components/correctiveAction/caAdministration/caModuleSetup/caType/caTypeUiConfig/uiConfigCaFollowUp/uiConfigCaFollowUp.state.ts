// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaFollowUpComponent } from "../../../../../caFollowUp/caFollowUp.component";

  name: "app.catype.catypeuiconfig.cafollowup",
  url: "/cafollowup",
  component: CaFollowUpComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'cafollowup',
//   loadComponent: () => import('./catypeuiconfigcafollowup.component').then(m => m.CaFollowUpComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/cafollowup']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caTypeUiConfigCaFollowUp')]);