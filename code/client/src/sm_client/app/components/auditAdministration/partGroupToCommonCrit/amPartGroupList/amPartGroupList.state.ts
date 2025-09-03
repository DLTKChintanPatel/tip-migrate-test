// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AmPartGroupList} from './amPartGroupList.component';

  name: "app.ampartgrouptocommonrelation.ampartgrouplist";
  url: "/ampartgrouplist";
  component: AmPartGroupList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ampartgrouplist',
//   loadComponent: () => import('./ampartgrouplist.component').then(m => m.AmPartGroupList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ampartgrouplist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('amPartGroupList')]);