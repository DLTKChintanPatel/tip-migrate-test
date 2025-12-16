import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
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

export const AmEscalationRoute = applyUnsavedChangesGuard(routes);
