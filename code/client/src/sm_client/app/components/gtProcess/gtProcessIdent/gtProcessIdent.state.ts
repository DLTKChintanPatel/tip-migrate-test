// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {GtProcessIdent} from './gtProcessIdent.component';

  name: "app.gtprocess.gtprocessident";
  url: "/gtprocessident";
  component: GtProcessIdent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'gtprocessident',
//   loadComponent: () => import('./gtprocessident.component').then(m => m.GtProcessIdent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/gtprocessident'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('gtProcessIdent')])