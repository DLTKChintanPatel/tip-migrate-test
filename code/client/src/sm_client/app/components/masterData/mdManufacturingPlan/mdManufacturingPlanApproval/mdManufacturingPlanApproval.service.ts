// LINT_TAG ECDEB1A24EC002E56C9F7E8652AD5D42478EA4BA4656CF56A6B9F1241C7F9BC1
'use strict';
import { Injectable } from '@angular/core';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CancelPlanApprovalRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cancelPlanApprovalRequestDTO.model';
import { CreateUpdatePlanApprovalRequestDTO } from 'src/sm_client/app/common/dataservice/dto/createUpdatePlanApprovalRequestDTO.model';
import { GPlanApprListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gPlanApprListRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { MfgPlanApplyRoutingStepsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/mfgPlanApplyRoutingStepsRequestDTO.model';
import { SavePlanApprovalCommentsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/savePlanApprovalCommentsRequestDTO.model';
import { UpdateReadyForApprovalStatusRequestDTO } from 'src/sm_client/app/common/dataservice/dto/updateReadyForApprovalStatusRequestDTO.model';
import { ValidateApprovedGrpRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validateApprovedGrpRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
@Injectable({
    providedIn: 'root',
})
export class MdManufacturingPlanApprovalService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getGAApprovalsData(param: GPlanApprListRequestDTO) {
        return this.angularDataService.getGAApprovals(param).pipe(map(response => response.body ));
    }

    createUpdatePlanApprovals(param: CreateUpdatePlanApprovalRequestDTO) {
        return this.angularDataService.createUpdatePlanApprovals(param).pipe(map(response => response.body ));
    }

    validateApprovedGrp(param: ValidateApprovedGrpRequestDTO) {
        return this.angularDataService.validateApprovedGrp(param).pipe(map(response => response.body ));
    }

    getMemoText(request: MemoRequestDTO) {
        return this.angularDataService.getMemoText(request).pipe(map(response => response.body ));
    }

    updateApprovalComment(request: SavePlanApprovalCommentsRequestDTO) {
        return this.angularDataService.saveUpdateApprovalComments(request).pipe(map(response => response.body ));
    }

    sortApprovals(request: CreateUpdatePlanApprovalRequestDTO) {
        return this.angularDataService.sortPlanApprovals(request).pipe(map(response => response.body ));
    }

    readyForApproval(request: UpdateReadyForApprovalStatusRequestDTO) {
        return this.angularDataService.readyForPlanApproval(request).pipe(map(response => response.body ));
    }

    cancelPlanApproval(request: CancelPlanApprovalRequestDTO) {
        return this.angularDataService.cancelPlanApproval(request).pipe(map(response => response.body ));
    }

    getMfgPlanByNumberAndRevision(request: MfgPlanApplyRoutingStepsRequestDTO) {
        return this.angularDataService.getMfgPlanByNumberAndRevision(request).pipe(map(response => response.body ));
    }

    getApprovalsGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [ {
            "alignment":    'center',
            "dataField":    'planItem',
            "caption":      lang["PLAN_ITEM"],
            "allowSorting": false
        },
        {
				"id":	'mdManufacturingPlanApprovalGrid1',
            "alignment":    'center',
            "dataField":    'itemValue',
            "caption":      lang["ITEM_VALUE"],
            "allowSorting": false
        },
        {
				"id":	'mdManufacturingPlanApprovalGrid2',
            "alignment":    'center',
            "dataField":    'revision',
            "caption":      lang["RECORD_REVISION"],
            "allowSorting": false
        },
        {
				"id":	'mdManufacturingPlanApprovalGrid3',
            "alignment":    'center',
            "dataField":    'approvedBy',
            "caption":      lang["RESP_FOR_APPROVAL"],
            "allowSorting": false
        },
        {
				"id":	'mdManufacturingPlanApprovalGrid4',
            "alignment":    'center',
            "dataField":    'planRevision',
            "caption":      lang["PLAN_REVISION"],
            "allowSorting": false
        },
        {
				"id":	'mdManufacturingPlanApprovalGrid5',
            "alignment":    'center',
            "dataField":    'transactionCompleted',
            "dataType":     'date',
            "format":       'MM/dd/yyyy HH:mm',
            "caption":      lang["TRANSACT_COMPLETE"],
            "allowSorting": false
        },
        {
				"id":	'mdManufacturingPlanApprovalGrid6',
            "alignment":    'center',
            "dataField":    'transactedBy',
            "caption":      lang["TRANSACTED_BY"],
            "allowSorting": false
        },
        {
				"id":	'mdManufacturingPlanApprovalGrid7',
            "alignment":    'center',
            "dataField":    'planApprovalStatus',
            "caption":      lang["APPROVAL_STATUS"],
            "allowSorting": false
        }
        ];
        return columns;
    }

}

