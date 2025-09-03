// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiMasterRelationList} from './riMasterRelationList.component';

  name: "app.rimasterrelation.rimasterrelationlist",
  url: "/rimasterrelationlist",
  component: RiMasterRelationList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rimasterrelationlist',
//   loadComponent: () => import('./rimasterrelationlist.component').then(m => m.RiMasterRelationList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rimasterrelationlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riMasterRelationList')]);