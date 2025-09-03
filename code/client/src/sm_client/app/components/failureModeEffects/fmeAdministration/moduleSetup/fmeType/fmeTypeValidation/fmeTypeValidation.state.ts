// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { FmeTypeValidationComponent } from "./fmeTypeValidation.component";

    name: 'app.fmetype.fmetypevalidation';
    url: '/fmetypevalidation';
    component: FmeTypeValidationComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'fmetypevalidation',
//   loadComponent: () => import('./fmetypevalidation.component').then(m => m.FmeTypeValidationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/fmetypevalidation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('fmeTypeValidation')]);