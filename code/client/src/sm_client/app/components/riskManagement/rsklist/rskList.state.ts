// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RskListComponent } from "./rskList.component";

  name: "app.riskmanagement.rskList",
  url: "/rskList",
  component: RskListComponent,
  params: {
    "data": null
  }
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.convertStateToRoute(stateName)

// Angular Router equivalent:
// {
//   path: 'rskList',
//   loadComponent: () => import('./rskList.component').then(m => m.RskListComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rskList'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.convertStateToRoute('rskList')])