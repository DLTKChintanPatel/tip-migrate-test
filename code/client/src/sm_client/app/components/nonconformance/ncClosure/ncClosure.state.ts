// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcClosureComponent } from "./ncClosure.component";

  name: "app.nonconformance.ncclosure",
  url: "/ncclosure",
  component: NcClosureComponent,
  params: {
    "reverse":           false,
    "currentNumber":     null,
    "validationMessage": null,
    "autoDisplayPopup84": false,
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ncclosure',
//   loadComponent: () => import('./ncclosure.component').then(m => m.NcClosureComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ncclosure']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('NcClosure')]);