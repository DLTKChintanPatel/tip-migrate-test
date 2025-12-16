import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
    path: "",
    loadComponent: () => import('./materialAllocation/materialAllocation.component').then(m => m.MaterialAllocation)
}];

export const ImProcessRoute = applyUnsavedChangesGuard(routes);
