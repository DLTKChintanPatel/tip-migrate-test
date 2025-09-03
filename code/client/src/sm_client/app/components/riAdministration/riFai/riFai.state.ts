// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RiFai } from "./riFai.component";

    name: "app.rifai";
    url: "/rifai";
    component: RiFai,
    abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rifai',
//   loadComponent: () => import('./rifai.component').then(m => m.RiFai),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rifai']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riFai')]);