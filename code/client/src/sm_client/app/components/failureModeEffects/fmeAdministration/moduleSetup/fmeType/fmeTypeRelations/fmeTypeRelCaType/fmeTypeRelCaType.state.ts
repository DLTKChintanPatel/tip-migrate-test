// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { FmeTypeRelCaTypeComponent } from './fmeTypeRelCaType.component';

  name: "app.fmetype.fmetyperelations.fmetyperelcatype",
  url: "/fmetyperelcatype",
  component: FmeTypeRelCaTypeComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'fmetyperelcatype',
//   loadComponent: () => import('./fmetyperelcatype.component').then(m => m.FmeTypeRelCaTypeComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/fmetyperelcatype']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('fmeTypeRelCaType')]);