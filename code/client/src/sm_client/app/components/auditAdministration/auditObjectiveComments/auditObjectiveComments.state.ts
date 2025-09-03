// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AuditObjectiveComments} from './auditObjectiveComments.component';

  name: "app.auditobjectivecomments",
  url: "/auditobjectivecomments",
  component: AuditObjectiveComments,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'auditobjectivecomments',
//   loadComponent: () => import('./auditobjectivecomments.component').then(m => m.AuditObjectiveComments),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/auditobjectivecomments']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('auditObjectiveComments')]);