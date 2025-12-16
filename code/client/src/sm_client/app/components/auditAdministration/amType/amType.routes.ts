import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import("./amType.component").then(m => m.AmTypeComponent),
    children: [
      {
        path: "",
        redirectTo: "amtypelist",
        pathMatch: "full"
      },
      {
        path: "amtypelist",
        loadComponent: () => import("./amTypeList/amTypeList.component").then(m => m.AmTypeListComponent)
      },
      {
        path: "amtypecomments",
        loadComponent: () => import("./amTypeComments/amTypeComments.component").then(m => m.AmTypeCommentsComponent)
      },
      {
        path: "amtypeactivation",
        loadComponent: () => import("./amTypeActivation/amTypeActivation.component").then(m => m.AmTypeActivationComponent)
      },
      {
        path: "amtypeintegration",
        loadComponent: () => import("./amTypeIntegration/amTypeIntegration.component").then(m => m.AmTypeIntegrationComponent)
      },
      {
        path: "amtypecriteria",
        loadComponent: () => import("./amTypeCriteria/amTypeCriteria.component").then(m => m.AmTypeCriteriaComponent)
      },
      {
        path: "amtypeescalation",
        loadComponent: () => import("./amTypeEscalation/amTypeEscalation.component").then(m => m.AmTypeEscalationComponent)
      },
      {
        path: "amtypevalidation",
        loadComponent: () => import("./amTypeValidation/amTypeValidation.component").then(m => m.AmTypeValidationComponent)
      },
      {
        path: "amtypepopup",
        loadComponent: () => import("./amTypePopUp/amTypePopUp.component").then(m => m.AmTypePopUpComponent)
      },
      {
        path: "amtyperelations",
        loadChildren: () => import("./amTypeRelations/amTypeRelations.routes").then(m => m.AmTypeRelationsRoute)
      },
      {
        path: "amtypeuiconfig",
        loadChildren: () => import("./amTypeUiConfig/amTypeUiConfig.routes").then(m => m.AmTypeUiConfigRoute)
      }
    ]
  }
];

export const AmTypeRoute = applyUnsavedChangesGuard(routes);
