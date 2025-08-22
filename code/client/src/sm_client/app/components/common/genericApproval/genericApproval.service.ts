import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CancelPlanApprovalRequestDTO } from "src/sm_client/app/common/dataservice/dto/cancelPlanApprovalRequestDTO.model";
import { CreateUpdatePlanApprovalRequestDTO } from "src/sm_client/app/common/dataservice/dto/createUpdatePlanApprovalRequestDTO.model";
import { GPlanApprListRequestDTO } from "src/sm_client/app/common/dataservice/dto/gPlanApprListRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { MfgPlanApplyRoutingStepsRequestDTO } from "src/sm_client/app/common/dataservice/dto/mfgPlanApplyRoutingStepsRequestDTO.model";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";
import { SavePlanApprovalCommentsRequestDTO } from "src/sm_client/app/common/dataservice/dto/savePlanApprovalCommentsRequestDTO.model";
import { UpdateReadyForApprovalStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateReadyForApprovalStatusRequestDTO.model";
import { ValidateApprovedGrpRequestDTO } from "src/sm_client/app/common/dataservice/dto/validateApprovedGrpRequestDTO.model";
import { WorkOrderApprovalValidationRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderApprovalValidationRequestDTO.model";
import { WorkOrderRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class GenericApprovalService {

    constructor(private angularDataService: AngularDataService) {};

    getGAApprovalsData(param: GPlanApprListRequestDTO) {
        return this.angularDataService.getGAApprovals(param).pipe(
            map(response => response.body)
        );
    }

    createUpdatePlanApprovals(param: CreateUpdatePlanApprovalRequestDTO) {
        return this.angularDataService.createUpdatePlanApprovals(param).pipe(
            map(response => response.body)
        );
    }

    validateApprovedGrp(param: ValidateApprovedGrpRequestDTO) {
        return this.angularDataService.validateApprovedGrp(param).pipe(
            map(response => response.body)
        );
    }

    getMemoText(request: MemoRequestDTO) {
        return this.angularDataService.getMemoText(request).pipe(
            map(response => response.body)
        );
    }

    updateApprovalComment(request: SavePlanApprovalCommentsRequestDTO) {
        return this.angularDataService.saveUpdateApprovalComments(request).pipe(
            map(response => response.body)
        );
    }

    sortApprovals(request: CreateUpdatePlanApprovalRequestDTO) {
        return this.angularDataService.sortPlanApprovals(request).pipe(
            map(response => response.body)
        );
    }

    readyForApproval(request: UpdateReadyForApprovalStatusRequestDTO) {
        return this.angularDataService.readyForPlanApproval(request).pipe(
            map(response => response.body)
        );
    }

    cancelApproval(request: CancelPlanApprovalRequestDTO) {
        return this.angularDataService.cancelPlanApproval(request).pipe(
            map(response => response.body)
        );
    }

    getMfgPlanByNumberAndRevision(request: MfgPlanApplyRoutingStepsRequestDTO) {
        return this.angularDataService.getMfgPlanByNumberAndRevision(request).pipe(
            map(response => response.body)
        );
    }

    getWoApprovalValidationResult(request: WorkOrderApprovalValidationRequestDTO) {
        return this.angularDataService.getWoApprovalValidationResult(request).pipe(
            map(response => response.body)
        );
    }

    getWorkOrder(params: WorkOrderRequestDTO) {
        return this.angularDataService.getWorkOrder(params).pipe(
            map(response => response.body)
        );
    }

    getSFEPwAdmin(params: pwAdminRequestDTO) {
        return this.angularDataService.getSFEPwAdmin(params).pipe(
            map(response => response.body)
        );
    }

    getApprovalsGridColumns(lang: any, planItem: string, showAssignOrder: boolean) {
        let defaultColumnConfig = {
            "allowFiltering": false,
            "allowGrouping":  false,
            "allowSearch":    false,
            "allowSorting":   false
        };
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   planItem == 'WORK ORDER' ? lang.CHANGE_NUM : lang.REVISION,
                ...defaultColumnConfig
            },
            {
                "alignment": 'center',
                "dataField": 'approvedBy',
                "caption":   lang.RESPONSIBLE_APPRO,
                ...defaultColumnConfig
            },
            {
                "alignment": 'center',
                "dataField": 'transactionCompleted',
                "caption":   lang.TRANSACT_COMPLETE,
                ...defaultColumnConfig
            },
            {
                "alignment": 'center',
                "dataField": 'transactedBy',
                "caption":   lang.TRANSACTED_BY,
                ...defaultColumnConfig
            },
            {
                "alignment": 'center',
                "dataField": 'planApprovalStatus',
                "caption":   lang.APPROVAL_STATUS,
                ...defaultColumnConfig
            },
            {
                "alignment": 'center',
                "dataField": 'asmntOrder',
                "caption":   lang.ASSIGN_ORDER,
                "visible": showAssignOrder, 
                ...defaultColumnConfig
            }
        ];
        return columns;
    }
}