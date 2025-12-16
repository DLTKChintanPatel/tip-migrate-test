import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import("./inspectionLevel.component").then(m => m.InspectionLevel),
    children: [
      {
        path: "",
        redirectTo: "inspectionlevellist",
        pathMatch: "full"
      },
      {
        path: "inspectionlevellist",
        loadComponent: () => import("./inspectionLevelList/inspectionLevelList.component").then(m => m.InspectionLevelList)
      },
      {
        path: "inspectionlevelformview",
        loadComponent: () => import("./inspectionLevelFormView/inspectionLevelFormView.component").then(m => m.InspectionLevelFormView)
      }
    ]
  }
];

export const InspectionLevelRoute = applyUnsavedChangesGuard(routes);
