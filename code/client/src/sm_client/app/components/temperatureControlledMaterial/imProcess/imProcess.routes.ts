import { Routes } from "@angular/router";

export const ImProcessRoute: Routes = [{
    path: "",
    loadComponent: () => import('./materialAllocation/materialAllocation.component').then(m => m.MaterialAllocation)
}];
