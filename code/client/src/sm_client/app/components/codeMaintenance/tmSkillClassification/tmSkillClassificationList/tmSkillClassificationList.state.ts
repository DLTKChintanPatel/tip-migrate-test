// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TmSkillClassificationList} from './tmSkillClassificationList.component';

  name: "app.codemaintenance.tmskillclassification.tmskillclassificationlist";
  url: "/tmskillclassificationlist";
  component: TmSkillClassificationList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tmskillclassificationlist',
//   loadComponent: () => import('./tmskillclassificationlist.component').then(m => m.TmSkillClassificationList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tmskillclassificationlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmSkillClassificationList')]);