// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import { TmPersonnelToSkillRelationListComponent } from "./tmPersonnelToSkillRelationList.component";

    name: 'app.trainingmanagement.tmpersonneltoskillrelation.tmpersonneltoskillrelationlist';
    url: '/tmpersonneltoskillrelationlist';
    component: TmPersonnelToSkillRelationListComponent
}*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'tmpersonneltoskillrelationlist',
//   loadComponent: () => import('./tmpersonneltoskillrelationlist.component').then(m => m.TmPersonnelToSkillRelationListComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/tmpersonneltoskillrelationlist']);
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmPersonnelToSkillRelationList')]);