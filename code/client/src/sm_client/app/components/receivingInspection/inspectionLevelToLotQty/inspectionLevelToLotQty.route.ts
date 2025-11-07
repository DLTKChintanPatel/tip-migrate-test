import { Routes } from '@angular/router';

export const InspectionLevelToLotQtyRoute: Routes = [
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
        loadComponent: () => import("./inspectionLevelLotQtyRel/inspectionlevellotqtyrel.component").then(m => m.Inspectionlevellotqtyrel)
      }
    ]
  }
];
