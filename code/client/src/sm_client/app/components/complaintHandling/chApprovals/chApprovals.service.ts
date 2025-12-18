'use strict';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ApprovalGroupRequestDTO } from 'src/sm_client/app/common/dataservice/dto/approvalGroupRequestDTO.model';
import { ApprovalGroupResponseDTO } from 'src/sm_client/app/common/dataservice/dto/approvalGroupResponseDTO.model';
import { BaseDTO } from 'src/sm_client/app/common/dataservice/dto/baseDTO.model';
import { CHApprovalCommentsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cHApprovalCommentsRequestDTO.model';
import { CHApprovalCommentsResponseDTO } from 'src/sm_client/app/common/dataservice/dto/cHApprovalCommentsResponseDTO.model';
import { ChApprovalsListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chApprovalsListRequestDTO.model';
import { ChApprovalsListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/chApprovalsListResponseDTO.model';
import { ChProcessToNextStatusRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chProcessToNextStatusRequestDTO.model';
import { ChProcessToNextStatusResponseDTO } from 'src/sm_client/app/common/dataservice/dto/chProcessToNextStatusResponseDTO.model';
import { ChRecordGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chRecordGetRequestDTO.model';
import { ChSortApprovalRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chSortApprovalRequestDTO.model';
import { ComplaintHandlingDTO } from 'src/sm_client/app/common/dataservice/dto/complaintHandlingDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { MemoResponseDTO } from 'src/sm_client/app/common/dataservice/dto/memoResponseDTO.model';
import { ValidateApprovedGrpRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validateApprovedGrpRequestDTO.model';
import { ValidateApprovedGrpResponseDTO } from 'src/sm_client/app/common/dataservice/dto/validateApprovedGrpResponseDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { ApprRejectListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/apprRejectListRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class ChApprovalsService {
    constructor(private angularDataService: AngularDataService) {

    }

    getCHApprovalsData(param: ChApprovalsListRequestDTO): Observable<ChApprovalsListResponseDTO> {
        return this.angularDataService.getCHApprovals(param)
            .pipe(map(response => response.body));
    }

    getMemoText(request: MemoRequestDTO): Observable<MemoResponseDTO> {
        return this.angularDataService.getMemo(request)
            .pipe(map(response => response.body));
    }

    updateApprovalComment(request: CHApprovalCommentsRequestDTO): Observable<CHApprovalCommentsResponseDTO> {
        return this.angularDataService.updateCHApprovalComment(request)
            .pipe(map(response => response.body));
    }

    sortApprovals(request: ChSortApprovalRequestDTO): Observable<BaseDTO> {
        return this.angularDataService.sortChApprovals(request)
            .pipe(map(response => response.body));
    }

    createOrUpdateChApproval(param: ChProcessToNextStatusRequestDTO): Observable<ChProcessToNextStatusResponseDTO> {
        return this.angularDataService.createOrUpdateChApproval(param)
            .pipe(map(response => response.body));
    }

    validateApprovedGrp(param: ValidateApprovedGrpRequestDTO): Observable<ValidateApprovedGrpResponseDTO> {
        return this.angularDataService.validateApprovedGrp(param)
            .pipe(map(response => response.body));
    }

    processToNextChStatus(request: ChProcessToNextStatusRequestDTO): Observable<ChProcessToNextStatusResponseDTO> {
        return this.angularDataService.processToNextChStatus(request)
            .pipe(map(response => response.body));
    }

    getChRecord(request: ChRecordGetRequestDTO): Observable<ComplaintHandlingDTO> {
        return this.angularDataService.getChRecord(request)
            .pipe(map(response => response.body));
    }

    getApprovalData(request: ApprovalGroupRequestDTO): Observable<ApprovalGroupResponseDTO> {
        return this.angularDataService.getApprovalData(request)
            .pipe(map(response => response.body));
    }

    getNextStatusAssignTo(request: ChProcessToNextStatusRequestDTO): Observable<ApprovalGroupResponseDTO> {
        return this.angularDataService.getNextStatusAssignToCh(request)
            .pipe(map(response => response.body));
    }

    getApprRejectList(request: ApprRejectListRequestDTO) {
        return this.angularDataService.getApprRejectList(request)
            .pipe(map(response => response.body));
    }

    getApprovalsGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'chApprovalsGrid1',
                "alignment": 'center',
                "dataField": 'revision',
                "dataType":  'number',
                "caption":   lang['REVISION']
            },
            {
				"id":	'chApprovalsGrid2',
                "alignment": 'center',
                "dataField": 'presp',
                "dataType":  'string',
                "caption":   lang['RESPONSIBLE_APPRO']
            },
            {
				"id":	'chApprovalsGrid3',
                "alignment": 'center',
                "dataField": 'datetimeAppr',
                "dataType":  'string',
                "caption":   lang['TRANSACTION_COMPLETED']
            },
            {
				"id":	'chApprovalsGrid4',
                "alignment":    'center',
                "dataField":    'approvedby',
                "dataType":     'string',
                "caption":      lang['TRANSACTED_BY'],
                "cellTemplate": "approvedbyDrillDown",
            },
            {
				"id":	'chApprovalsGrid5',
                "alignment": 'center',
                "dataField": 'approvalStatus',
                "dataType":  'string',
                "caption":   lang['APPROVAL_STATUS'],
            },
            {
				"id":	'chApprovalsGrid5a',
                "alignment": 'center',
                "dataField": 'apprRejectReason',
                "caption":   lang['APPROVAL_REJECTION_REASON']
            },
            {
				"id":	'chApprovalsGrid6',
                "alignment": 'center',
                "dataField": 'asmntOrder',
                "dataType":  'number',
                "caption":   lang['TASK_SEQUENCE'],
                "sortOrder": 'asc',
                "visible":   false
            }
        ];
        return columns;
    }

    getLoginIdGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'chApprovalsGrid7',
                "alignment": 'center',
                "dataField": 'approvalGroup',
                "caption":   lang['APPROVAL_GROUP']
            },
            {
				"id":	'chApprovalsGrid8',
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang['LOGIN_ID']
            },
            {
				"id":	'chApprovalsGrid9',
                "alignment": 'center',
                "dataField": 'firstName',
                "caption":   lang['FIRST_NAME']
            },
            {
				"id":	'chApprovalsGrid10',
                "alignment": 'center',
                "dataField": 'lastName',
                "caption":   lang['LAST_NAME']
            },
            {
				"id":	'chApprovalsGrid11',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
            {
				"id":	'chApprovalsGrid12',
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang['DATE_MODIFIED']
            },
            {
				"id":	'chApprovalsGrid13',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['WHO_MODIFIED']
            }

        ];
        return columns;
    }
}
