import { Routes } from '@angular/router';

export const AmCommonCriteriaRoute: Routes = [
  {
    path: '',
    loadComponent: () => import("./amCommonCriteria.component").then(m => m.AmCommonCriteria),
    children: [
      {
        path: "",
        redirectTo: "amcommoncriteriaquery",
        pathMatch: "full"
      },
      {
        path: "amcommoncriteriaquery",
        loadComponent: () => import("./amCommonCriteriaQuery/amCommonCriteriaQuery.component").then(m => m.AmCommonCriteriaQuery)
      },
      {
        path: "amcommoncriterialist",
        loadComponent: () => import("./amCommonCriteriaList/amCommonCriteriaList.component").then(m => m.AmCommonCriteriaList)
      },
      {
        path: "amcommoncriteriadetail",
        loadComponent: () => import("./amCommonCriteriaFormView/amCommonCriteriaFormView.component").then(m => m.AmCommonCriteriaFormView)
      }
    ]
  }
];
