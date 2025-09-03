// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RevisionHistory} from './revisionHistory.component';

    name: "app.imsetup.revisionhistory",
    url: "/revisionhistory",
    component: RevisionHistory
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'revisionhistory',
//   loadComponent: () => import('./revisionhistory.component').then(m => m.RevisionHistory),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/revisionhistory']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('revisionHistory')]);