import { Routes } from "@angular/router";

export const MasterDataRoute: Routes = [{
    path: "",
    loadComponent: () => import('./masterData.component').then(m => m.MasterDataComponent),
    children: [
        {
            path: 'mdmanufacturingplan',
            loadChildren: () => import("./mdManufacturingPlan/mdManufacturingPlan.route").then(m => m.MdManufacturingPlanRoute)
        },
        {
            path: 'mdrouting',
            loadChildren: () => import("./mdRouting/mdRouting.route").then(m => m.MdRoutingRoute)
        },
        {
            path: 'mdworkorder',
            loadChildren: () => import("./mdWorkOrder/mdWorkOrder.route").then(m => m.WorkOrderRoute)
        },
        {
            path: 'planningtype',
            loadChildren: () => import('./General/planningType/planningType.route').then(m => m.PlanningTypeRoute)
        },
        {
            path: 'projecttoplanapprovalrelation',
            loadChildren: () => import('./General/projectToPlanApprovalRelation/projectToPlanApprovalRelation.routes').then(m => m.ProjectToPlanApprovalRelationRoutes)
        },
    ]
}];