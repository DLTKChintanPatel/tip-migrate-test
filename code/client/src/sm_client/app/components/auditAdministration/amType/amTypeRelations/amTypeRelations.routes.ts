import { Routes } from '@angular/router';

export const AmTypeRelationsRoute: Routes = [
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
