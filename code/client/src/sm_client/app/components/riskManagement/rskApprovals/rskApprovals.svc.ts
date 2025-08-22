'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Observable } from 'rxjs';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { MemoResponseDTO } from 'src/sm_client/app/common/dataservice/dto/memoResponseDTO.model';
import { RskApprovalCommentsAttachRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskApprovalCommentsAttachRequestDTO.model';
import { RskApprovalCommentsAttachResponseDTO } from 'src/sm_client/app/common/dataservice/dto/rskApprovalCommentsAttachResponseDTO.model';
import { RskApprovalListSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskApprovalListSaveRequestDTO.model';
import { RskApprovalsCreateOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskApprovalsCreateOrUpdateRequestDTO.model';
import { RskApprovalsCreateOrUpdateResponseDTO } from 'src/sm_client/app/common/dataservice/dto/rskApprovalsCreateOrUpdateResponseDTO.model';
import { RskApprovalsListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskApprovalsListRequestDTO.model';
import { RskApprovalsListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/rskApprovalsListResponseDTO.model';
import { ValidateApprovedGrpRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validateApprovedGrpRequestDTO.model';
import { ValidateApprovedGrpResponseDTO } from 'src/sm_client/app/common/dataservice/dto/validateApprovedGrpResponseDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class RskApprovalsService {
    constructor(public angularDataService: AngularDataService) {}

    getMemo(params: MemoRequestDTO): Observable<MemoResponseDTO> {
        return this.angularDataService.getMemo(params).pipe(map(response => response.body));
    }

    validateApprovedGrp(params: ValidateApprovedGrpRequestDTO): Observable<ValidateApprovedGrpResponseDTO> {
        return this.angularDataService.validateApprovedGrp(params).pipe(map(response => response.body));
    }

    getRskApprovalsList(params: RskApprovalsListRequestDTO): Observable<RskApprovalsListResponseDTO> {
        return this.angularDataService.getRskApprovalsList(params).pipe(map(response => response.body));
    }

    createOrUpdateRskApproval(params: RskApprovalsCreateOrUpdateRequestDTO): Observable<RskApprovalsCreateOrUpdateResponseDTO> {
        return this.angularDataService.createOrUpdateRskApproval(params).pipe(map(response => response.body));
    }

    updateRskApprovalCommentsAndAttach(params: RskApprovalCommentsAttachRequestDTO): Observable<RskApprovalCommentsAttachResponseDTO> {
        return this.angularDataService.updateRskApprovalCommentsAndAttach(params).pipe(map(response => response.body));
    }

    saveRskApprovalList(params: RskApprovalListSaveRequestDTO): Observable<RskApprovalsListResponseDTO> {
        return this.angularDataService.saveRskApprovalList(params).pipe(map(response => response.body));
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
                "caption":      lang['RESPONSIBLE_FOR_APPROVAL'],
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