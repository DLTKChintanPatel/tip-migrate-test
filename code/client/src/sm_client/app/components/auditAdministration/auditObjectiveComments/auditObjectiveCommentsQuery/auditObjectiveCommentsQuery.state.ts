// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AuditObjectiveCommentsQuery} from './auditObjectiveCommentsQuery.component';

  name: "app.auditobjectivecomments.auditobjectivecommentsquery";
  url: "/auditobjectivecommentsquery";
  component: AuditObjectiveCommentsQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'auditobjectivecommentsquery',
//   loadComponent: () => import('./auditobjectivecommentsquery.component').then(m => m.AuditObjectiveCommentsQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/auditobjectivecommentsquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('auditObjectiveCommentsQuery')]);