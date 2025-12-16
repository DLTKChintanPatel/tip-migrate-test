import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import("./apprReject.component").then(m => m.ApprReject),
    children: [
      {
        path: "",
        redirectTo: "apprrejectquery",
        pathMatch: "full"
      },
      {
        path: "apprrejectquery",
        loadComponent: () => import("./apprRejectQuery/apprRejectQuery.component").then(m => m.ApprRejectQuery)
      },
      {
        path: "apprrejectlist",
        loadComponent: () => import("./apprRejectList/apprRejectList.component").then(m => m.ApprRejectList)
      },
      {
        path: "apprrejectformview",
        loadComponent: () => import("./apprRejectFormView/apprRejectFormView.component").then(m => m.ApprRejectFormView)
      }
    ]
  }
];

export const ApprRejectRoute = applyUnsavedChangesGuard(routes);
