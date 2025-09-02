// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { CaIdentificationComponent } from "src/sm_client/app/components/correctiveAction/caIdentification/caIdentification.component";

  name: "app.catype.catypeuiconfig.caidentification",
  url: "/caidentification",
  component: CaIdentificationComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'caidentification',
//   loadComponent: () => import('./catypeuiconfigcaidentification.component').then(m => m.CaIdentificationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/caidentification']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caTypeUiConfigCaIdentification')]);