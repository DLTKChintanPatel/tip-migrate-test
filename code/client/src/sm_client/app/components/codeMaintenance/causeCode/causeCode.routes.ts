import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import("./causeCode.component").then(m => m.CauseCode),
    children: [
      {
        path: "",
        redirectTo: "causecodequery",
        pathMatch: "full"
      },
      {
        path: "causecodequery",
        loadComponent: () => import("./causeCodeQuery/causeCodeQuery.component").then(m => m.CauseCodeQuery)
      },
      {
        path: "causecodelist",
        loadComponent: () => import("./causeCodeList/causeCodeList.component").then(m => m.CauseCodeList)
      },
      {
        path: "causecodeformview",
        loadComponent: () => import("./causeCodeFormView/causeCodeFormView.component").then(m => m.CauseCodeFormView)
      }
    ]
  }
];
export const CauseCodeRoute = applyUnsavedChangesGuard(routes);
