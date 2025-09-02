// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ChangeClassificationList} from './changeClassificationList.component';

  name: "app.codemaintenance.changeclassification.changeclassificationlist",
  url: "/changeclassificationlist",
  component: ChangeClassificationList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'changeclassificationlist',
//   loadComponent: () => import('./changeclassificationlist.component').then(m => m.ChangeClassificationList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/changeclassificationlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('changeClassificationList')]);