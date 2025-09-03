// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SfeTestInspectListComponent } from "./sfeTestInspectList.component";

  name: "app.shopfloorexecution.sfetestinspect.sfetestinspectlist";
  url: "/sfetestinspectlist";
  component: SfeTestInspectListComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfetestinspectlist',
//   loadComponent: () => import('./sfetestinspectlist.component').then(m => m.SfeTestInspectListComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfetestinspectlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeTestInspectList')]);