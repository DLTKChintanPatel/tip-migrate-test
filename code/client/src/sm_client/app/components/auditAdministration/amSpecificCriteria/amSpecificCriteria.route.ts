import { Routes } from '@angular/router';

export const AmSpecificCriteriaRoute: Routes = [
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

export const AmSpecificCriteriaRouteShort: Routes = [
  {
    path: '',
    loadComponent: () => import("./amSpecificCriteria.component").then(m => m.AmSpecificCriteria),
    children: [
      {
        path: "",
        redirectTo: "query",
        pathMatch: "full"
      },
      {
        path: "query",
        loadComponent: () => import("./amSpecificCriteriaQuery/amSpecificCriteriaQuery.component").then(m => m.AmSpecificCriteriaQuery)
      },
      {
        path: "list",
        loadComponent: () => import("./amSpecificCriteriaList/amSpecificCriteriaList.component").then(m => m.AmSpecificCriteriaList)
      },
      {
        path: "formview",
        loadComponent: () => import("./amSpecificCriteriaFormView/amSpecificCriteriaFormView.component").then(m => m.AmSpecificCriteriaFormView)
      }
    ]
  }
];
