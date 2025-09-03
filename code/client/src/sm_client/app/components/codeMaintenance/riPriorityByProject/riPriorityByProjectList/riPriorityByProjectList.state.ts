// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiPriorityByProjectList} from './riPriorityByProjectList.component';

  name: "app.riprioritybyproject.riprioritybyprojectlist",
  url: "/riprioritybyprojectlist",
  component: RiPriorityByProjectList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'riprioritybyprojectlist',
//   loadComponent: () => import('./riprioritybyprojectlist.component').then(m => m.RiPriorityByProjectList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/riprioritybyprojectlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riPriorityByProjectList')]);