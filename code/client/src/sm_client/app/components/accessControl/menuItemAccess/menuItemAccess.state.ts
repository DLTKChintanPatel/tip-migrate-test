// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {MenuItemAccess} from './menuItemAccess.component';

  name: "app.accesscontrol.menuitemaccess";
  url: "/menuitemaccess";
  component: MenuItemAccess,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'menuitemaccess',
//   loadComponent: () => import('./menuitemaccess.component').then(m => m.MenuItemAccess),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/menuitemaccess']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('menuItemAccess')]);