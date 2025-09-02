// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {CaReportsLateLetter} from './caReportsLateLetter.component';

  name: "app.careports.careportslateletter",
  url: "/careportslateletter",
  component: CaReportsLateLetter,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'careportslateletter',
//   loadComponent: () => import('./careportslateletter.component').then(m => m.CaReportsLateLetter),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/careportslateletter']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caReportsLateLetter')]);