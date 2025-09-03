// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiPriorityByProjectFormView} from './riPriorityByProjectFormView.component';

  name: "app.riprioritybyproject.riprioritybyprojectformview",
  url: "/riprioritybyprojectformview",
  component: RiPriorityByProjectFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'riprioritybyprojectformview',
//   loadComponent: () => import('./riprioritybyprojectformview.component').then(m => m.RiPriorityByProjectFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/riprioritybyprojectformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riPriorityByProjectFormView')]);