import { Routes } from '@angular/router';

export const AmEscalationRoute: Routes = [
  {
    path: '',
    loadComponent: () => import("./amEscalation.component").then(m => m.AmEscalation),
    children: [
      {
        path: "",
        redirectTo: "amescalationlist",
        pathMatch: "full"
      },
      {
        path: "amescalationlist",
        loadComponent: () => import("./amEscalationList/amEscalationList.component").then(m => m.AmEscalationList)
      },
      {
        path: "amescalationform",
        loadComponent: () => import("./amEscalationFormView/amEscalationFormView.component").then(m => m.AmEscalationFormView)
      }
    ]
  }
];
