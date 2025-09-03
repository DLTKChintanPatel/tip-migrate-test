// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TmSkillClassificationQuery} from './tmSkillClassificationQuery.component';

  name: "app.codemaintenance.tmskillclassification.tmskillclassificationquery";
  url: "/tmskillclassificationquery";
  component: TmSkillClassificationQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tmskillclassificationquery',
//   loadComponent: () => import('./tmskillclassificationquery.component').then(m => m.TmSkillClassificationQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tmskillclassificationquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmSkillClassificationQuery')]);