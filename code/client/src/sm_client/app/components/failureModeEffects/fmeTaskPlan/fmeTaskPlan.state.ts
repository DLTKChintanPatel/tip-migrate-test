// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { FmeTaskPlanComponent } from "./fmeTaskPlan.component";

    name: 'app.failuremodeeffects.fmetaskplan';
    url: '/fmetaskplan';
    component: FmeTaskPlanComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'fmetaskplan',
//   loadComponent: () => import('./fmetaskplan.component').then(m => m.FmeTaskPlanComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/fmetaskplan']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('fmeTaskPlan')]);