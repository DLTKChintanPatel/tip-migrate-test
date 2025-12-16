import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
    path: "",
    loadComponent: () => import("./traceableBOM.component").then(m => m.TraceableBOMComponent),
    children: [
        {
            path: '',
            redirectTo: 'traceablebomquery',
            pathMatch: 'full'
        },
        {
            path: 'traceablebomquery',
            loadComponent: () => import('./traceableBOMQuery/traceableBOMQuery.component').then(m => m.TraceableBOMQueryComponent)
        },
        {
            path: 'traceablebomupperlist',
            loadComponent: () => import('./traceableBOMUpperList/traceableBOMUpperList.component').then(m => m.TraceableBOMUpperListComponent)
        },
        {
            path: 'traceablebomlowerrel',
            loadComponent: () => import('./traceableBOMLowerRel/traceableBOMLowerRel.component').then(m => m.TraceableBOMLowerRelComponent)
        }
    ]
}];

export const TraceableBomRoute = applyUnsavedChangesGuard(routes);