import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import("./amProcessToCommonRelation.component").then(m => m.ProcessToCommonRelation),
    children: [
      {
        path: "",
        redirectTo: "amprocessquery",
        pathMatch: "full"
      },
      {
        path: "amprocessquery",
        loadComponent: () => import("./amProcessQuery/amProcessToCommonRelationQuery.component").then(m => m.ProcessToCommonRelationQuery)
      },
      {
        path: "amprocesscodelist",
        loadComponent: () => import("./amProcessCodeList/amProcessToCommonRelationList.component").then(m => m.ProcessToCommonRelationList)
      },
      {
        path: "amprocesstocommoncrit",
        loadComponent: () => import("./amProcessToCommonCrit/amProcessToCommonCrit.component").then(m => m.amProcessToCommonCritComponent)
      }
    ]
  }
];

export const ProcessToCommonCritRoute = applyUnsavedChangesGuard(routes);
