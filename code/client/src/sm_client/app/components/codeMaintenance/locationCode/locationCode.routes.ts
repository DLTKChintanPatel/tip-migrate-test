import { Routes } from "@angular/router";

export const LocationCodeRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./locationCode.component').then(m => m.LocationCode),
        children: [
            {
                path: '',
                redirectTo: 'locationcodequery',
                pathMatch: 'full'
            },
            {
                path: 'locationcodequery',
                loadComponent: () => import('./locationCodeQuery/locationCodeQuery.component').then(m => m.LocationCodeQuery)
            },
            {
                path: 'locationcodelist',
                loadComponent: () => import('./locationCodeList/locationCodeList.component').then(m => m.LocationCodeList)
            },
            {
                path: 'locationcodeformview',
                loadComponent: () => import('./locationCodeFormView/locationCodeFormView.component').then(m => m.LocationCodeFormView)
            },
            {
                path: "locationcodebinlocation",
                loadComponent: () => import("./locationCodeBinLocation/locationCodeBinLocation.component").then(m => m.LocationCodeBinLocation)
            }
        ]
    }
];
