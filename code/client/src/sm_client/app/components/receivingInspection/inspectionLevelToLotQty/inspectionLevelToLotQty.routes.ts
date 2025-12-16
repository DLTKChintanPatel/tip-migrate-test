import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import("./inspectionLevelToLotQty.component").then(m => m.InspectionLevelToLotQty),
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
        path: "inspectionlevellotqtyrel",
        loadComponent: () => import("./inspectionlevellotqtyrel/inspectionlevellotqtyrel.component").then(m => m.Inspectionlevellotqtyrel)
      }
    ]
  }
];

export const InspectionLevelToLotQtyRoute = applyUnsavedChangesGuard(routes);
