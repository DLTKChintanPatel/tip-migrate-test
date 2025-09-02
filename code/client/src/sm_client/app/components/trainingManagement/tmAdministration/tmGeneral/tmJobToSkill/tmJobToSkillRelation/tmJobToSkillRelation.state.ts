// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import {TmJobToSkillRelation} from './tmJobToSkillRelation.component';

  name: "app.trainingmanagement.tmjobtoskill.tmjobtoskillrelation",
  url: "/tmjobtoskillrelation",
  component: TmJobToSkillRelation
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'tmjobtoskillrelation',
//   loadComponent: () => import('./tmjobtoskillrelation.component').then(m => m.TmJobToSkillRelation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/tmjobtoskillrelation']);
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmJobToSkillRelation')]);