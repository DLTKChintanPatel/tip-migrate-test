// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import { TmSkillLevelTraining } from "./tmSkillLevelTraining.component";

  name: "app.trainingmanagement.tmskilllevel.tmskillleveltraining",
  url: "/tmskillleveltraining",
  component: TmSkillLevelTraining
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.convertStateToRoute(stateName)

// Angular Router equivalent:
// {
//  , path: 'tmskillleveltraining',
//   loadComponent: () => import('./tmskillleveltraining.component').then(m => m.TmSkillLevelTraining),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/tmskillleveltraining'])
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.convertStateToRoute('tmSkillLevelTraining')])