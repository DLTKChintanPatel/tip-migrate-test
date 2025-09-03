// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { DmWhereUsedComponent } from './dmWhereUsed.component';

  name: "app.documentmanagement.dmprocess.dmwhereused";
  url: "/dmwhereused";
  component: DmWhereUsedComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'dmwhereused',
//   loadComponent: () => import('./dmwhereused.component').then(m => m.DmWhereUsedComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/dmwhereused'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('dmWhereUsed')])