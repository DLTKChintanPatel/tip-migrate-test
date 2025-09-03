// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { AmTypeCriteriaComponent } from "./amTypeCriteria.component";

    name: 'app.amtype.amtypecriteria',
    url: '/amtypecriteria',
    component: AmTypeCriteriaComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'amtypecriteria',
//   loadComponent: () => import('./amtypecriteria.component').then(m => m.AmTypeCriteriaComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/amtypecriteria']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('amTypeCriteria')]);