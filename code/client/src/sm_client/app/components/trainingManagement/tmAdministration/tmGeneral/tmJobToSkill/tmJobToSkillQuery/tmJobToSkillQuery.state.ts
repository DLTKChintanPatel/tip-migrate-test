// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import {TmJobToSkillQuery} from './tmJobToSkillQuery.component';

  name: "app.trainingmanagement.tmjobtoskill.tmjobtoskillquery";
  url: "/tmjobtoskillquery";
  component: TmJobToSkillQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'tmjobtoskillquery',
//   loadComponent: () => import('./tmjobtoskillquery.component').then(m => m.TmJobToSkillQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/tmjobtoskillquery']);
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmJobToSkillQuery')]);