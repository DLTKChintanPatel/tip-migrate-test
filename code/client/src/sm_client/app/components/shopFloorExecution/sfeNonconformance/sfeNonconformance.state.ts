// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NonconformanceComponent } from "../../nonconformance/nonconformance.component";

  name: 'app.shopfloorexecution.sfenonconformance',
  url:  '/sfenonconformance',
  component: NonconformanceComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfenonconformance',
//   loadComponent: () => import('./sfenonconformance.component').then(m => m.NonconformanceComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfenonconformance']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeNonConformance')]);