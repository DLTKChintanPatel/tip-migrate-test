// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import { TmPersonnelToSkillRelationComponent } from "./tmPersonnelToSkillRelation.component";

    name: 'app.trainingmanagement.tmpersonneltoskillrelation';
    url: '/tmpersonneltoskillrelation';
    component: TmPersonnelToSkillRelationComponent,
    abstract: true
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'tmpersonneltoskillrelation',
//   loadComponent: () => import('./tmpersonneltoskillrelation.component').then(m => m.TmPersonnelToSkillRelationComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/tmpersonneltoskillrelation']);
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmPersonnelToSkillRelation')]);