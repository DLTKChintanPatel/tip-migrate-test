import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import("./amSpecificCriteria.component").then(m => m.AmSpecificCriteria),
    children: [
      {
        path: "",
        redirectTo: "amspecificcriteriaquery",
        pathMatch: "full"
      },
      {
        path: "amspecificcriteriaquery",
        loadComponent: () => import("./amSpecificCriteriaQuery/amSpecificCriteriaQuery.component").then(m => m.AmSpecificCriteriaQuery)
      },
      {
        path: "amspecificcriterialist",
        loadComponent: () => import("./amSpecificCriteriaList/amSpecificCriteriaList.component").then(m => m.AmSpecificCriteriaList)
      },
      {
        path: "amspecificcriteriaformview",
        loadComponent: () => import("./amSpecificCriteriaFormView/amSpecificCriteriaFormView.component").then(m => m.AmSpecificCriteriaFormView)
      }
    ]
  }
];

export const AmSpecificCriteriaRoute = applyUnsavedChangesGuard(routes);
