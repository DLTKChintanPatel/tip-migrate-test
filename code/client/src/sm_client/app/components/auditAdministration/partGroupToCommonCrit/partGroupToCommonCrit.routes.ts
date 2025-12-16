import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import("./amPartGroupToCommonRelation.component").then(m => m.PartGroupToCommonCrit),
    children: [
      {
        path: "",
        redirectTo: "ampartgroupquery",
        pathMatch: "full"
      },
      {
        path: "ampartgroupquery",
        loadComponent: () => import("./amPartGroupQuery/amPartGroupQuery.component").then(m => m.PartGroupToCommonCritQuery)
      },
      {
        path: "ampartgrouplist",
        loadComponent: () => import("./amPartGroupList/amPartGroupList.component").then(m => m.AmPartGroupList)
      },
      {
        path: "ampartgrouptocommoncrit",
        loadComponent: () => import("./amPartGroupToCommonCrit/amPartGroupToCommonCrit.component").then(m => m.PartGroupToCommonCritFormView)
      }
    ]
  }
];

export const PartGroupToCommonCritRoute = applyUnsavedChangesGuard(routes);
