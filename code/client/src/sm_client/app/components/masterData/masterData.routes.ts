import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

const routes: Routes = [{
    path: "",
    loadComponent: () => import('./masterData.component').then(m => m.MasterDataComponent),
    children: [
        {
            path: 'mdmanufacturingplan',
            loadChildren: () => import("./mdManufacturingPlan/mdManufacturingPlan.routes").then(m => m.MdManufacturingPlanRoute)
        },
        {
            path: 'mdrouting',
            loadChildren: () => import("./mdRouting/mdRouting.routes").then(m => m.MdRoutingRoute)
        },
        {
            path: 'mdworkorder',
            loadChildren: () => import("./mdWorkOrder/mdWorkOrder.routes").then(m => m.WorkOrderRoute)
        },
        {
            path: 'planningtype',
            loadChildren: () => import('./General/planningType/planningType.routes').then(m => m.PlanningTypeRoute)
        },
        {
            path: 'projecttoplanapprovalrelation',
            loadChildren: () => import('./General/projectToPlanApprovalRelation/projectToPlanApprovalRelation.routes').then(m => m.ProjectToPlanApprovalRelationRoutes)
        },
    ]
}];

export const MasterDataRoute = applyUnsavedChangesGuard(routes);