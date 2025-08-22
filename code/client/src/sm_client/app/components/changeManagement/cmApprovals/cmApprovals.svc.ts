'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { MemoResponseDTO } from 'src/sm_client/app/common/dataservice/dto/memoResponseDTO.model';
import { ValidateApprovedGrpRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validateApprovedGrpRequestDTO.model';
import { ValidateApprovedGrpResponseDTO } from 'src/sm_client/app/common/dataservice/dto/validateApprovedGrpResponseDTO.model';
import { CmApprovalCommentsAttachRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmApprovalCommentsAttachRequestDTO.model';
import { CmApprovalCommentsAttachResponseDTO } from 'src/sm_client/app/common/dataservice/dto/cmApprovalCommentsAttachResponseDTO.model';
import { CmApprovalsCreateOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmApprovalsCreateOrUpdateRequestDTO.model';
import { CmApprovalsCreateOrUpdateResponseDTO } from 'src/sm_client/app/common/dataservice/dto/cmApprovalsCreateOrUpdateResponseDTO.model';
import { CmApprovalsListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmApprovalsListRequestDTO.model';
import { CmApprovalsListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/cmApprovalsListResponseDTO.model';
import { CmApprovalsListSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmApprovalsListSaveRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class CmApprovalsService {
    constructor(public angularDataService: AngularDataService) { }

    getMemo(params: MemoRequestDTO): Observable<MemoResponseDTO> {
        return this.angularDataService.getMemo(params).pipe(map(response => response.body));
    }

    validateApprovedGrp(params: ValidateApprovedGrpRequestDTO): Observable<ValidateApprovedGrpResponseDTO> {
        return this.angularDataService.validateApprovedGrp(params).pipe(map(response => response.body));
    }

    getCmApprovalsList(params: CmApprovalsListRequestDTO): Observable<CmApprovalsListResponseDTO> {
        return this.angularDataService.getCmApprovalsList(params).pipe(map(response => response.body));
    }

    createOrUpdateCmApproval(params: CmApprovalsCreateOrUpdateRequestDTO): Observable<CmApprovalsCreateOrUpdateResponseDTO> {
        return this.angularDataService.createOrUpdateCmApproval(params).pipe(map(response => response.body));
    }

    saveCmApprovalList(params: CmApprovalsListSaveRequestDTO): Observable<CmApprovalsListResponseDTO> {
        return this.angularDataService.saveCmApprovalList(params).pipe(map(response => response.body));
    }

    updateCmApprovalCommentsAndAttach(params: CmApprovalCommentsAttachRequestDTO): Observable<CmApprovalCommentsAttachResponseDTO> {
        return this.angularDataService.updateCmApprovalCommentsAndAttach(params).pipe(map(response => response.body));
    }

    getApprovalsGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'revision',
                "dataType":  'string',
                "caption":   lang['REVISION'],
                "sortOrder": "desc"
            },
            {
                "alignment":    'center',
                "dataField":    'presp',
                "dataType":     'string',
                "caption":      lang['RESPONSIBLE_APPRO'],
                "cellTemplate": 'prespViewTemplate'
            },
            {
                "alignment": 'center',
                "dataField": 'datetimeAppr',
                "dataType":  'date',
                "caption":   lang['TRANSACTION_COMPLETED']
            },
            {
                "alignment":    'center',
                "dataField":    'approvedby',
                "dataType":     'string',
                "caption":      lang['TRANSACTED_BY'],
                "cellTemplate": 'approvedByViewTemplate'
            },
            {
                "alignment": 'center',
                "dataField": 'approvalStatus',
                "dataType":  'string',
                "caption":   lang['APPROVAL_STATUS'],
            },

        ];
        return columns;
    }
}