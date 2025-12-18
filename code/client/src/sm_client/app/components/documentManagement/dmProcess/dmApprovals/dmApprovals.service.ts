'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DmApprRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmApprRequestDTO.model';
import { DmDocumentManagementRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentManagementRequestDTO.model';
import { ValidateApprovedGrpRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validateApprovedGrpRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { DmSortApprovalRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmSortApprovalRequestDTO.model';
import { DmApprovalsListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmApprovalsListRequestDTO.model';
import { ApprRejectListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/apprRejectListRequestDTO.model';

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

    getApprRejectList(request: ApprRejectListRequestDTO) {
        return this.angularDataService.getApprRejectList(request).pipe(map(result => result.body));
    }

    getApprovalsGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'docRev',
                "dataType":  'string',
                "caption":   lang["REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'presp',
                "dataType":  'string',
                "caption":   lang["RESP_FOR_APPROVAL"]
            },
            {
                "alignment": 'center',
                "dataField": 'datetimeAppr',
                "dataType":  'datetime',
                "caption":   lang["TRANSACTION_COMPLETED"]
            },
            {
                "alignment": 'center',
                "dataField": 'approvedBy',
                "dataType":  'string',
                "caption":   lang["TRANSACTED_BY"],
            },
            {
                "alignment": 'center',
                "dataField": 'approvalStatus',
                "dataType":  'string',
                "caption":   lang["APPROVAL_STATUS"],
            },
            {
                "alignment": 'center',
                "dataField": 'apprRejectReason',
                "caption":   lang['APPROVAL_REJECTION_REASON']
            }];
        return columns;
    }
}
