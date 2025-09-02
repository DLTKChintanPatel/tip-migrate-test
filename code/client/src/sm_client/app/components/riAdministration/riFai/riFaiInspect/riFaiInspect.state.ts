// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RiFaiInspect } from "./riFaiInspect.component";

    name: "app.rifai.rifaiinspect",
    url: "/rifaiinspect",
    component: RiFaiInspect,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rifaiinspect',
//   loadComponent: () => import('./rifaiinspect.component').then(m => m.RiFaiInspect),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rifaiinspect']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riFaiInspect')]);