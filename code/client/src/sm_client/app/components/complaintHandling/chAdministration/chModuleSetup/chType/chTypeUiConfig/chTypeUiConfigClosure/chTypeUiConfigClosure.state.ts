// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ChClosureComponent } from "src/sm_client/app/components/complaintHandling/chClosure/chClosure.component";

  name: "app.chtype.chtypeuiconfig.closure",
  url: "/closure",
  component: ChClosureComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'closure',
//   loadComponent: () => import('./chtypeuiconfigclosure.component').then(m => m.ChClosureComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/closure']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chTypeUiConfigClosure')]);