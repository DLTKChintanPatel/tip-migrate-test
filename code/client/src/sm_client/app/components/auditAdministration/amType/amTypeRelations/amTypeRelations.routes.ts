import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import("./amTypeRelations.component").then(m => m.AmTypeRelations),
    children: [
      {
        path: "",
        redirectTo: "amtypecatyperelation",
        pathMatch: "full"
      },
      {
        path: "amtypecatyperelation",
        loadComponent: () => import("./amTypeCATypeRelation/amTypeCATypeRelation.component").then(m => m.AmTypeCATypeRelationComponent)
      },
      {
        path: "passorfailcoderelation",
        loadComponent: () => import("./passOrFailCodeRelation/passOrFailCodeRelation.component").then(m => m.PassOrFailCodeRelationComponent)
      }
    ]
  }
];

export const AmTypeRelationsRoute = applyUnsavedChangesGuard(routes);
