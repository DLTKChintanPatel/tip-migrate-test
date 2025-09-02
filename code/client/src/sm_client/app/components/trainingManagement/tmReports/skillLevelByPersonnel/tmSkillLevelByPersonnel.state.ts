// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import {TmSkillLevelByPersonnel} from './tmSkillLevelByPersonnel.component';

  name: "app.trainingmanagement.tmreports.skilllevelbypersonnel",
  url: "/skilllevelbypersonnel",
  component: TmSkillLevelByPersonnel
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'skilllevelbypersonnel',
//   loadComponent: () => import('./tmskilllevelbypersonnel.component').then(m => m.TmSkillLevelByPersonnel),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/skilllevelbypersonnel']);
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmSkillLevelByPersonnel')]);