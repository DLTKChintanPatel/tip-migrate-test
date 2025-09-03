// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AuditObjectiveCommentsFormView} from './auditObjectiveCommentsFormView.component';

  name: "app.auditobjectivecomments.auditobjectivecommentsformview";
  url: "/auditobjectivecommentsformview";
  component: AuditObjectiveCommentsFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'auditobjectivecommentsformview',
//   loadComponent: () => import('./auditobjectivecommentsformview.component').then(m => m.AuditObjectiveCommentsFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/auditobjectivecommentsformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('auditObjectiveCommentsFormView')]);