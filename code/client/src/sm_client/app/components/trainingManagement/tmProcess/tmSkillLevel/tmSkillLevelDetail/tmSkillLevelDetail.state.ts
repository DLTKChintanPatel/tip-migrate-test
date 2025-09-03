// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import { TmSkillLevelDetail } from "./tmSkillLevelDetail.component";

  name: "app.trainingmanagement.tmskilllevel.tmskillleveldetail";
  url: "/tmskillleveldetail";
  component: TmSkillLevelDetail
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'tmskillleveldetail',
//   loadComponent: () => import('./tmskillleveldetail.component').then(m => m.TmSkillLevelDetail),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/tmskillleveldetail']);
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmSkillLevelDetail')]);