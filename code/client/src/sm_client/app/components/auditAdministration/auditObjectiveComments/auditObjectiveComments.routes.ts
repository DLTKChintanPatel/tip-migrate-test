import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import("./auditObjectiveComments.component").then(m => m.AuditObjectiveComments),
    children: [
      {
        path: "",
        redirectTo: "auditobjectivecommentsquery",
        pathMatch: "full"
      },
      {
        path: "auditobjectivecommentsquery",
        loadComponent: () => import("./auditObjectiveCommentsQuery/auditObjectiveCommentsQuery.component").then(m => m.AuditObjectiveCommentsQuery)
      },
      {
        path: "auditobjectivecommentslist",
        loadComponent: () => import("./auditObjectiveCommentsList/auditObjectiveCommentsList.component").then(m => m.AuditObjectiveCommentsList)
      },
      {
        path: "auditobjectivecommentsformview",
        loadComponent: () => import("./auditObjectiveCommentsForm/auditObjectiveCommentsFormView.component").then(m => m.AuditObjectiveCommentsFormView)
      }
    ]
  }
];

export const AuditObjectiveCommentsRoute = applyUnsavedChangesGuard(routes);
