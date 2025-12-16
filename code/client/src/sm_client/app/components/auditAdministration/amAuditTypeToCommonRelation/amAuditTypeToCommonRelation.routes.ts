import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import("./amAuditTypeToCommonRelation.component").then(m => m.AmAuditTypeToCommonRelation),
    children: [
      {
        path: "",
        redirectTo: "amaudittypequery",
        pathMatch: "full"
      },
      {
        path: "amaudittypequery",
        loadComponent: () => import("./amAuditTypeQuery/amAuditTypeQuery.component").then(m => m.AmAuditTypeQuery)
      },
      {
        path: "amaudittypelist",
        loadComponent: () => import("./amAuditTypeList/amAuditTypeList.component").then(m => m.AmAuditTypeList)
      },
      {
        path: "amaudittypetocommoncrit",
        loadComponent: () => import("./amAuditTypeToCommonCrit/amAuditTypeToCommonCrit.component").then(m => m.AmAuditTypeToCommonCrit)
      }
    ]
  }
];

export const AmAuditTypeToCommonRelationRoute = applyUnsavedChangesGuard(routes);
