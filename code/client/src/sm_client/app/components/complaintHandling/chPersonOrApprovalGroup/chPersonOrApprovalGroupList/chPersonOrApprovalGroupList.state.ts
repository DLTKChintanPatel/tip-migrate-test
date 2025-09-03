// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {ChPersonOrApprovalGroupList} from './chPersonOrApprovalGroupList.component';

  name: "app.chpersonorapprovalgroup.chpersonorapprovalgrouplist";
  url: "/chpersonorapprovalgrouplist";
  component: ChPersonOrApprovalGroupList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chpersonorapprovalgrouplist',
//   loadComponent: () => import('./chpersonorapprovalgrouplist.component').then(m => m.ChPersonOrApprovalGroupList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chpersonorapprovalgrouplist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chPersonOrApprovalGroupList')]);