// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import {TmSkillsExpiration} from './tmSkillsExpiration.component';

  name: "app.trainingmanagement.tmreports.skillsexpiration";
  url: "/skillsexpiration";
  component: TmSkillsExpiration
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'skillsexpiration',
//   loadComponent: () => import('./tmskillsexpiration.component').then(m => m.TmSkillsExpiration),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/skillsexpiration']);
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmSkillsExpiration')]);