// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiFaiReport} from './riFaiReport.component';

  name: "app.rifaireport",
  url: "/rifaireport",
  component: RiFaiReport,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rifaireport',
//   loadComponent: () => import('./rifaireport.component').then(m => m.RiFaiReport),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rifaireport']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riFaiReport')]);