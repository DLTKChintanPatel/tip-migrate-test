// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {NcEscalationList} from './ncEscalationList.component';

  name: "app.ncescalation.ncescalationlist";
  url: "/ncescalationlist";
  component: NcEscalationList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ncescalationlist',
//   loadComponent: () => import('./ncescalationlist.component').then(m => m.NcEscalationList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ncescalationlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('ncEscalationList')]);