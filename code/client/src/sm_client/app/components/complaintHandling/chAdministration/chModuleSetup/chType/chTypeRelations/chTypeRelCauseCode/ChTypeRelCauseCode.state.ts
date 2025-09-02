// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ChTypeRelCauseCodeComponent } from './ChTypeRelCauseCode.component';

  name: "app.chtype.chtyperelations.chtyperelcausecode",
  url: "/chtyperelcausecode",
  component: ChTypeRelCauseCodeComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chtyperelcausecode',
//   loadComponent: () => import('./chtyperelcausecode.component').then(m => m.ChTypeRelCauseCodeComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chtyperelcausecode']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chTypeRelCauseCode')]);