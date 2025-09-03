// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TmSkillClassification} from './tmSkillClassification.component';

  name: "app.codemaintenance.tmskillclassification",
  url: "/tmskillclassification",
  component: TmSkillClassification;
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tmskillclassification',
//   loadComponent: () => import('./tmskillclassification.component').then(m => m.TmSkillClassification),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tmskillclassification']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmSkillClassification')]);