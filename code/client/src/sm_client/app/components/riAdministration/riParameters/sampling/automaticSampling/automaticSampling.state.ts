// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AutomaticSampling} from './automaticSampling.component';

  name: "app.riparameters.sampling.automatic";
  url: "/automaticsampling";
  component: AutomaticSampling
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'automaticsampling',
//   loadComponent: () => import('./automaticsampling.component').then(m => m.AutomaticSampling),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/automaticsampling']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('automaticSampling')]);