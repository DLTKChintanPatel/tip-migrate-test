// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {CaEscalationList} from './caEscalationList.component';

  name: "app.caescalation.caescalationlist";
  url: "/caescalationlist";
  component: CaEscalationList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'caescalationlist',
//   loadComponent: () => import('./caescalationlist.component').then(m => m.CaEscalationList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/caescalationlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caEscalationList')]);