// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {MenuItemAccessDetails} from './menuItemAccessDetails.component';

  name: "app.accesscontrol.menuitemaccess.menuitemaccessdetails",
  url: "/menuitemaccessdetails",
  component: MenuItemAccessDetails,
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'menuitemaccessdetails',
//   loadComponent: () => import('./menuitemaccessdetails.component').then(m => m.MenuItemAccessDetails),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/menuitemaccessdetails']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('menuItemAccessDetails')]);