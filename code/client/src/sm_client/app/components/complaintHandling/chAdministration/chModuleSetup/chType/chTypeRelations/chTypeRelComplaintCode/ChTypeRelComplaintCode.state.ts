// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ChTypeRelComplaintCodeComponent } from './ChTypeRelComplaintCode.component';

  name: "app.chtype.chtyperelations.chtyperelcomplaintcode",
  url: "/chtyperelcomplaintcode",
  component: ChTypeRelComplaintCodeComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chtyperelcomplaintcode',
//   loadComponent: () => import('./chtyperelcomplaintcode.component').then(m => m.ChTypeRelComplaintCodeComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chtyperelcomplaintcode']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chTypeRelComplaintCode')]);