// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ApqEscalationList} from './apqEscalationList.component';

  name: "app.apqescalation.apqescalationlist";
  url: "/apqescalationlist";
  component: ApqEscalationList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'apqescalationlist',
//   loadComponent: () => import('./apqescalationlist.component').then(m => m.ApqEscalationList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/apqescalationlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('apqEscalationList')]);