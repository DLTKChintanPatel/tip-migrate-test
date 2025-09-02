// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { ChTypeRelSourceCodeComponent } from './ChTypeRelSourceCode.component';

  name: "app.chtype.chtyperelations.chtyperelsourcecode",
  url: "/chtyperelsourcecode",
  component: ChTypeRelSourceCodeComponent,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chtyperelsourcecode',
//   loadComponent: () => import('./chtyperelsourcecode.component').then(m => m.ChTypeRelSourceCodeComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chtyperelsourcecode']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chTypeRelSourceCode')]);