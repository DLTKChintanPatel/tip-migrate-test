// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ChIdentificationComponent } from "src/sm_client/app/components/complaintHandling/chIdentification/chIdentification.component";

  name: "app.chtype.chtypeuiconfig.identification",
  url: "/identification",
  component: ChIdentificationComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'identification',
//   loadComponent: () => import('./chtypeuiconfigidentification.component').then(m => m.ChIdentificationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/identification']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chTypeUiConfigIdentification')]);