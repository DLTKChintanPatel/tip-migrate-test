// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiPriorityByInspectionList} from './riPriorityByInspectionList.component';

  name: "app.riprioritybyinspection.riprioritybyinspectionlist";
  url: "/riprioritybyinspectionlist";
  component: RiPriorityByInspectionList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'riprioritybyinspectionlist',
//   loadComponent: () => import('./riprioritybyinspectionlist.component').then(m => m.RiPriorityByInspectionList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/riprioritybyinspectionlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riPriorityByInspectionList')]);