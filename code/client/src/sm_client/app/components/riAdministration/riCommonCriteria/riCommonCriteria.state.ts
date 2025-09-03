// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RiCommonCriteria } from "./riCommonCriteria.component";

    name: "app.ricommoncriteria",
    url: "/ricommoncriteria",
    component: RiCommonCriteria,
    abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ricommoncriteria',
//   loadComponent: () => import('./ricommoncriteria.component').then(m => m.RiCommonCriteria),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ricommoncriteria']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riCommonCriteria')]);