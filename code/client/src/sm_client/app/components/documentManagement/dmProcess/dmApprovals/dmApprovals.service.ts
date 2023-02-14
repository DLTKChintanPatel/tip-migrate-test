// LINT_TAG B7B9BFD0F1B84B0E22C5824B752314340770A23C0F5A5AB9C2D6260D0579B743
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DmApprRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmApprRequestDTO.model';
import { DmDocumentManagementRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentManagementRequestDTO.model';
import { ValidateApprovedGrpRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validateApprovedGrpRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { DmSortApprovalRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmSortApprovalRequestDTO.model';
import { DmApprovalsListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmApprovalsListRequestDTO.model';

@Injectable({
    providedIn: "root"
})
export class DmApprovalsService {
    constructor(private angularDataService: AngularDataService) {
    }

    validateApprovedGrp(param: ValidateApprovedGrpRequestDTO) {
        return this.angularDataService.validateApprovedGrp(param).pipe(map(result => result.body));
    }

    getMemoText(param: MemoRequestDTO) {
        return this.angularDataService.getMemo(param).pipe(map(result => result.body));
    }

    sortApprovals(param: DmSortApprovalRequestDTO) {
        return this.angularDataService.sortDmApprovals(param).pipe(map(result => result.body));
    }

    getDMApprovalsData(param: DmApprovalsListRequestDTO) {
        return this.angularDataService.getDmApprovals(param).pipe(map(result => result.body));
    }

    saveOrUpdateDmAppr(param: DmApprRequestDTO) {
        return this.angularDataService.saveOrUpdateDmAppr(param).pipe(map(result => result.body));
    }

    saveOrUpdateDmDocument(params: DmDocumentManagementRequestDTO)  {
        return this.angularDataService.saveOrUpdateDmDocument(params).pipe(map(result => result.body));
    }

    getApprovalsGridColumns(lang: { REVISION: any; RESP_FOR_APPROVAL: any; TRANSACTION_COMPLETED: any; TRANSACTED_BY: any; APPROVAL_STATUS: any; }): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'docRev',
                "dataType":  'string',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'presp',
                "dataType":  'string',
                "caption":   lang.RESP_FOR_APPROVAL
            },
            {
                "alignment": 'center',
                "dataField": 'datetimeAppr',
                "dataType":  'datetime',
                "caption":   lang.TRANSACTION_COMPLETED
            },
            {
                "alignment": 'center',
                "dataField": 'approvedBy',
                "dataType":  'string',
                "caption":   lang.TRANSACTED_BY,
            },
            {
                "alignment": 'center',
                "dataField": 'approvalStatus',
                "dataType":  'string',
                "caption":   lang.APPROVAL_STATUS,
            },

        ];
        return columns;
    }
}
