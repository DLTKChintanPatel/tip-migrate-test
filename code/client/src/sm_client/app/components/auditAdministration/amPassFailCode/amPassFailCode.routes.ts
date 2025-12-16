import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import("./amPassFailCode.component").then(m => m.AmPassFailCode),
    children: [
      {
        path: "",
        redirectTo: "ampassfailcodequery",
        pathMatch: "full"
      },
      {
        path: "ampassfailcodequery",
        loadComponent: () => import("./amPassFailCodeQuery/amPassFailCodeQuery.component").then(m => m.AmPassFailCodeQuery)
      },
      {
        path: "ampassfailcodelist",
        loadComponent: () => import("./amPassFailCodeList/amPassFailCodeList.component").then(m => m.AmPassFailCodeList)
      },
      {
        path: "ampassfailcodeformview",
        loadComponent: () => import("./amPassFailCodeFormView/amPassFailCodeFormView.component").then(m => m.AmPassFailCodeFormView)
      }
    ]
  }
];

export const AmPassFailCodeRoute = applyUnsavedChangesGuard(routes);
