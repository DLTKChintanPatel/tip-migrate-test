import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
    path: "",
    loadComponent: () => import('./mdManufacturingPlan.component').then(m => m.MdManufacturingPlanComponent),
    children: [
        {
            path: 'mdmanufacturingplanapproval',
            loadComponent: () => import('./mdManufacturingPlanApproval/mdManufacturingPlanApproval.component').then(m => m.MdManufacturingPlanApprovalComponent)
        },
        {
            path: 'mdmanufacturingplanformview',
            loadComponent: () => import('./mdManufacturingPlanFormView/mdManufacturingPlanFormView.component').then(m => m.MdManufacturingPlanFormViewComponent)
        },
        {
            path: 'mdmanufacturingplanlist',
            loadComponent: () => import('./mdManufacturingPlanList/mdManufacturingPlanList.component').then(m => m.MdManufacturingPlanListComponent)
        },
        {
            path: 'mdmanufacturingplanoperationcode',
            loadComponent: () => import("../../../components/codeMaintenance/operationCode/operationCode.component").then(m => m.OperationCodeComponent),
            children: [
                {
                    path: 'mdmanufacturingplanoperationcodeapprovals',
                    loadComponent: () => import('../../../components/codeMaintenance/operationCode/operationCodeApprovals/operationCodeApprovals.component').then(m => m.OperationCodeApprovalsComponent)
                },
                {
                    path: 'mdmanufacturingplanoperationcodedatacapture',
                    loadComponent: () => import('../../../components/codeMaintenance/operationCode/operationCustomDataCapture/operationCustomDataCapture.component').then(m => m.OperationCustomDataCaptureComponent)
                },
                {
                    path: 'mdmanufacturingplanoperationcodedefectcoderelation',
                    loadComponent: () => import('../../../components/codeMaintenance/operationCode/operationCodeDefectRelation/operationCodeDefectRelation.component').then(m => m.OperationCodeDefectRelationComponent)
                },
                {
                    path: 'mdmanufacturingplanoperationcodedetails',
                    loadComponent: () => import('../../../components/codeMaintenance/operationCode/operationCodeDetails/operationCodeDetails.component').then(m => m.OperationCodeDetailsComponent)
                },
                {
                    path: 'mdmanufacturingplanoperationcodelist',
                    loadComponent: () => import('../../../components/codeMaintenance/operationCode/operationCodeList/operationCodeList.component').then(m => m.OperationCodeListComponent)
                },
                {
                    path: 'mdmanufacturingplanoperationcodequery',
                    loadComponent: () => import('../../../components/codeMaintenance/operationCode/operationCodeQuery/operationCodeQuery.component').then(m => m.OperationCodeQueryComponent)
                },
                {
                    path: 'mdmanufacturingplanoperationcodeskilllevelrelation',
                    loadComponent: () => import('../../../components/codeMaintenance/operationCode/operationCodeSkillLevelRelation/operationCodeSkillLevelRelation.component').then(m => m.OperationCodeSkillLevelRelationComponent)
                }
            ]
        },
        {
            path: 'mdmanufacturingplanrouting',
            loadComponent: () => import('./mdManufacturingPlanRouting/mdManufacturingPlanRouting.component').then(m => m.MdManufacturingPlanRoutingComponent),
            children: [
                {
                    path: 'mdmanufacturingplanroutingapprovals',
                    loadComponent: () => import('./mdManufacturingPlanRouting/mdManufacturingPlanRoutingApprovals/mdManufacturingPlanRoutingApprovals.component').then(m => m.MdManufacturingPlanRoutingApprovalsComponent)
                },
                {
                    path: 'mdmanufacturingplanroutingopstep',
                    loadComponent: () => import('./mdManufacturingPlanRouting/mdManufacturingPlanRoutingOpStep/mdManufacturingPlanRoutingOpStep.component').then(m => m.MdManufacturingPlanRoutingOpStepComponent)
                },
                {
                    path: 'mdmanufacturingplanroutingroute',
                    loadComponent: () => import('./mdManufacturingPlanRouting/mdManufacturingPlanRoutingRoute/mdManufacturingPlanRoutingRoute.component').then(m => m.MdManufacturingPlanRoutingRouteComponent)
                }
            ]
        },
        {
            path: 'mdmanufacturingplanspecificinstructions',
            loadComponent: () => import('../../../components/codeMaintenance/specificInstruction/specificInstruction.component').then(m => m.SpecificInstructionComponent),
            children: [
                {
                    path: 'mfgspecificinstructiondetails',
                    loadComponent: () => import('../../../components/codeMaintenance/specificInstruction/specificInstructionDetails/specificInstructionDetails.component').then(m => m.SpecificInstructionDetailsComponent)
                },
                {
                    path: 'mfgspecificinstructionlist',
                    loadComponent: () => import('../../../components/codeMaintenance/specificInstruction/specificInstructionList/specificInstructionList.component').then(m => m.SpecificInstructionListComponent)
                },
                {
                    path: 'mfgspecificinstructionquery',
                    loadComponent: () => import('../../../components/codeMaintenance/specificInstruction/specificInstructionQuery/specificInstructionQuery.component').then(m => m.SpecificInstructionQueryComponent)
                },
                {
                    path: 'mdmanufacturingplanspecificsnstructionapprovals',
                    loadComponent: () => import('../../../components/codeMaintenance/specificInstruction/specificInstructionApprovals/specificInstructionApprovals.component').then(m => m.SpecificInstructionApprovalsComponent)
                }
            ]
        }
    ]
}];

export const MdManufacturingPlanRoute = applyUnsavedChangesGuard(routes);