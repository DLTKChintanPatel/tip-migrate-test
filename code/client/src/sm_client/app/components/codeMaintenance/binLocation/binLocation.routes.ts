import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import("./binLocation.component").then(m => m.BinLocation),
    children: [
      {
        path: "",
        redirectTo: "binlocationquery",
        pathMatch: "full"
      },
      {
        path: "binlocationquery",
        loadComponent: () => import("./binLocationQuery/binLocationQuery.component").then(m => m.BinLocationQuery)
      },
      {
        path: "binlocationlist",
        loadComponent: () => import("./binLocationList/binLocationList.component").then(m => m.BinLocationList)
      },
      {
        path: "binlocationformview",
        loadComponent: () => import("./binLocationFormView/binLocationFormView.component").then(m => m.BinLocationFormView)
      }
    ]
  }
];
export const BinLocationRoute = applyUnsavedChangesGuard(routes);
