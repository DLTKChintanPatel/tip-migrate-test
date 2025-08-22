import { FmeApprovalsListSaveRequestDTO } from './src/sm_client/app/common/dataservice/dto/fmeApprovalsListSaveRequestDTO.model';
import { FmeApprovalsListRequestDTO } from './src/sm_client/app/common/dataservice/dto/fmeApprovalsListRequestDTO.model';
import { FmeApprovalsCreateOrUpdateRequestDTO } from './src/sm_client/app/common/dataservice/dto/fmeApprovalsCreateOrUpdateRequestDTO.model';
import { FmeApprovalCommentsAttachRequestDTO } from './src/sm_client/app/common/dataservice/dto/fmeApprovalCommentsAttachRequestDTO.model';
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { ApqApprovalsListSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqApprovalsListSaveRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { ValidateApprovedGrpRequestDTO } from "src/sm_client/app/common/dataservice/dto/validateApprovedGrpRequestDTO.model";

@Injectable({
    providedIn: "root"
})
export class FmeApprovalsService {
    constructor(private angularDataService: AngularDataService) {
    }

    getMemo(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(map(result => result.body));
    }

    validateApprovedGrp(params: ValidateApprovedGrpRequestDTO) {
        return this.angularDataService.validateApprovedGrp(params).pipe(map(result => result.body));
    }

    getFmeApprovalsList(params: FmeApprovalsListRequestDTO) {
        return this.angularDataService.getFmeApprovalsList(params).pipe(map(result => result.body));
    }

    createOrUpdateFmeApproval(param: FmeApprovalsCreateOrUpdateRequestDTO) {
        return this.angularDataService.createOrUpdateFmeApproval(param).pipe(map(result => result.body));
    }

    updateFmeApprovalCommentsAndAttach(params: FmeApprovalCommentsAttachRequestDTO) {
        return this.angularDataService.updateFmeApprovalCommentsAndAttach(params).pipe(map(result => result.body));
    }

    saveFmeApprovalList(params: FmeApprovalsListSaveRequestDTO) {
        return this.angularDataService.saveFmeApprovalList(params).pipe(map(result => result.body));
    }

    getApprovalsGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [{
                alignment: 'center',
                dataField: 'revision',
                dataType:  'string',
                caption:   lang['REVISION'],
                sortOrder: "desc"
            },
            {
                alignment:    'center',
                dataField:    'presp',
                dataType:     'string',
                caption:      lang['RESPONSIBLE_FOR_APPROVAL'],
                cellTemplate: "prespViewTemplate"
            },
            {
                alignment: 'center',
                dataField: 'datetimeAppr',
                dataType:  'date',
                caption:   lang['TRANSACTION_COMPLETED'],
            },
            {
                alignment:    'center',
                dataField:    'approvedby',
                dataType:     'string',
                caption:      lang['TRANSACTED_BY'],
                cellTemplate: "approvedByViewTemplate"
            },
            {
                alignment: 'center',
                dataField: 'approvalStatus',
                dataType:  'string',
                caption:   lang['APPROVAL_STATUS'],
            }
        ];
        return columns;
    }    
}
