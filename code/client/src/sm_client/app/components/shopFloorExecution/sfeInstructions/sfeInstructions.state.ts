// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SfeInstructionsComponent } from "./sfeInstructions.component";

  name: "app.shopfloorexecution.sfeinstructions",
  url: "/sfeinstructions",
  component: SfeInstructionsComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfeinstructions',
//   loadComponent: () => import('./sfeinstructions.component').then(m => m.SfeInstructionsComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfeinstructions']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeInstructions')]);