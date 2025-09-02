// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { NcDispositionComponent } from "../../../nonconformance/ncDisposition/ncDisposition.component";

  name: 'app.shopfloorexecution.sfenonconformance.sfencdisposition',
  url:  '/sfencdisposition',
  component: NcDispositionComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfencdisposition',
//   loadComponent: () => import('./sfencdisposition.component').then(m => m.NcDispositionComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfencdisposition']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeNcDisposition')]);