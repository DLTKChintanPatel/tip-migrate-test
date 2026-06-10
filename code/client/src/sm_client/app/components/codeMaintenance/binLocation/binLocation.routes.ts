import { Routes } from '@angular/router';

export const BinLocationRoute: Routes = [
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
