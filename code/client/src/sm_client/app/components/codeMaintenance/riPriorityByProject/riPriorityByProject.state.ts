// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiPriorityByProject} from './riPriorityByProject.component';

  name: "app.riprioritybyproject",
  url: "/riprioritybyproject",
  component: RiPriorityByProject,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'riprioritybyproject',
//   loadComponent: () => import('./riprioritybyproject.component').then(m => m.RiPriorityByProject),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/riprioritybyproject']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riPriorityByProject')]);