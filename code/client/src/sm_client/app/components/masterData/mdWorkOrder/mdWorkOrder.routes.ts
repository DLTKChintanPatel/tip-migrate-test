import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
    path: "",
    loadComponent: () => import('./mdWorkOrder.component').then(m => m.MdWorkOrderComponent),
    children: [
        {
            path: '',
            redirectTo: 'woquery',
            pathMatch: 'full'
        },
        {
            path: 'woquery',
            loadComponent: () => import('./woQuery/woQuery.component').then(m => m.WOQueryComponent)
        },
        {
            path: 'wolist',
            loadComponent: () => import('./woList/woList.component').then(m => m.WOListComponent)
        },
        {
            path: 'workorder',
            loadComponent: () => import('./workOrder/workOrder.component').then(m => m.WorkOrderComponent)
        },
        {
            path: 'wopriority',
            loadComponent: () => import('./woPriority/woPriority.component').then(m => m.WOPriorityComponent)
        },
        {
            path: 'wonotes',
            loadComponent: () => import('./woNotes/woNotes.component').then(m => m.WONotesComponent)
        },
        {
            path: 'woserialnumbers',
            loadComponent: () => import('./woSerialNumbers/woSerialNumbers.component').then(m => m.WOSerialNumbersComponent)
        },
        {
            path: 'wopicklist',
            loadComponent: () => import('./woPickList/woPickList.component').then(m => m.WOPickListComponent)
        },
        {
            path: 'wobom',
            loadComponent: () => import('./woBom/woBom.component').then(m => m.WOBomComponent)
        },
        {
            path: 'woopsteprel',
            loadComponent: () => import('./woOpStepRel/woOpStepRel.component').then(m => m.WOOpStepRelComponent)
        },
        {
            path: 'mdworkorderapprovals',
            loadComponent: () => import('./mdWorkOrderApproval/mdWorkOrderApprovals.component').then(m => m.MdWorkOrderApprovalsComponent)
        }
    ]
}];

export const WorkOrderRoute = applyUnsavedChangesGuard(routes);