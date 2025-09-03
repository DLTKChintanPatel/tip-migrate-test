// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {amProcessToCommonCritComponent} from './amProcessToCommonCrit.component';

  name: "app.amprocesstocommonrelation.amprocesstocommoncrit";
  url: "/amprocesstocommoncrit";
  component: amProcessToCommonCritComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'amprocesstocommoncrit',
//   loadComponent: () => import('./amprocesstocommoncrit.component').then(m => m.amProcessToCommonCritComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/amprocesstocommoncrit']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('amProcessToCommonCrit')]);