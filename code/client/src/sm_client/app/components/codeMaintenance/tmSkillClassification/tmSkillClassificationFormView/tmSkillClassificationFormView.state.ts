// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {TmSkillClassificationFormView} from './tmSkillClassificationFormView.component';

  name: "app.codemaintenance.tmskillclassification.tmskillclassificationformview",
  url: "/tmskillclassificationformview",
  component: TmSkillClassificationFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tmskillclassificationformview',
//   loadComponent: () => import('./tmskillclassificationformview.component').then(m => m.TmSkillClassificationFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tmskillclassificationformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmSkillClassificationFormView')]);