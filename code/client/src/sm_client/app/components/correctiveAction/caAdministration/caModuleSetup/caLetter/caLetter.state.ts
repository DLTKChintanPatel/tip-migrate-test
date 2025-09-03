// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {CaLetter} from './caLetter.component';

  name: "app.caletter";
  url: "/caletter";
  component: CaLetter
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'caletter',
//   loadComponent: () => import('./caletter.component').then(m => m.CaLetter),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/caletter']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caLetter')]);