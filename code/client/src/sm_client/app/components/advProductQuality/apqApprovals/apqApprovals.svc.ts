import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ApqApprovalsListRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqApprovalsListRequestDTO.model";
import { ApqApprovalsCreateOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqApprovalsCreateOrUpdateRequestDTO.model";
import { ApqApprovalCommentsAttachRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqApprovalCommentsAttachRequestDTO.model";
import { ApqApprovalsListSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqApprovalsListSaveRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { ValidateApprovedGrpRequestDTO } from "src/sm_client/app/common/dataservice/dto/validateApprovedGrpRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: "root"
})
export class ApqApprovalsService {
    constructor(private angularDataService: AngularDataService) {
    }

    getMemo(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(map(result => result.body));
    }

    validateApprovedGrp(params: ValidateApprovedGrpRequestDTO) {
        return this.angularDataService.validateApprovedGrp(params).pipe(map(result => result.body));
    }

    getApqApprovalsList(params: ApqApprovalsListRequestDTO) {
        return this.angularDataService.getApqApprovalsList(params).pipe(map(result => result.body));
    }

    createOrUpdateApqApproval(param: ApqApprovalsCreateOrUpdateRequestDTO) {
        return this.angularDataService.createOrUpdateApqApproval(param).pipe(map(result => result.body));
    }

    updateApqApprovalCommentsAndAttach(params: ApqApprovalCommentsAttachRequestDTO) {
        return this.angularDataService.updateApqApprovalCommentsAndAttach(params).pipe(map(result => result.body));
    }

    saveApprovalList(params: ApqApprovalsListSaveRequestDTO) {
        return this.angularDataService.saveApprovalList(params).pipe(map(result => result.body));
    }

    getApprovalsGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'revision',
                "dataType":  'string',
                "caption":   lang.REVISION,
                "sortOrder": "desc"
            },
            {
                "alignment":    'center',
                "dataField":    'presp',
                "dataType":     'string',
                "caption":      lang.RESPONSIBLE_APPRO,
                "cellTemplate": "prespViewTemplate"
            },
            {
                "alignment": 'center',
                "dataField": 'datetimeAppr',
                "dataType":  'date',
                "caption":   lang.DATE_TIME_APPRO
            },
            {
                "alignment":    'center',
                "dataField":    'approvedby',
                "dataType":     'string',
                "caption":      lang.APPROVED_BY,
                "cellTemplate": "approvedByViewTemplate"
            },
            {
                "alignment": 'center',
                "dataField": 'approvalStatus',
                "dataType":  'string',
                "caption":   lang.APPROVAL_STATUS,
            },
            {
                "alignment": 'center',
                "dataField": 'asmntOrder',
                "dataType":  'number',
                "caption":   lang.TASK_SEQUENCE,
                "sortOrder": 'asc',
                "visible":   false
            },

        ];
        return columns;
    }
}
