import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { NcApprovalsListRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncApprovalsListRequestDTO.model";
import { NCApprovalCommentsRequestDTO } from "src/sm_client/app/common/dataservice/dto/nCApprovalCommentsRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { NcSortApprovalRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncSortApprovalRequestDTO.model";
import { NcProcessToNextStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncProcessToNextStatusRequestDTO.model";
import { ValidateApprovedGrpRequestDTO } from "src/sm_client/app/common/dataservice/dto/validateApprovedGrpRequestDTO.model";
import { NonconformanceGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model";
import { ApprovalGroupRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { ApprRejectListRequestDTO } from "src/sm_client/app/common/dataservice/dto/apprRejectListRequestDTO.model";

@Injectable({
    providedIn: "root"
})
export class NcApprovalsService {
    constructor(private angularDataService: AngularDataService) {
    }

    getNCApprovalsData(param: NcApprovalsListRequestDTO) {
        return this.angularDataService.getNCApprovals(param).pipe(map(result => result.body));
    }

    getMemoText(request: MemoRequestDTO) {
        return this.angularDataService.getMemo(request).pipe(map(result => result.body));
    }

    updateApprovalComment(request: NCApprovalCommentsRequestDTO) {
        return this.angularDataService.updateNCApprovalComment(request).pipe(map(result => result.body));
    }

    sortApprovals(request: NcSortApprovalRequestDTO) {
        return this.angularDataService.sortNcApprovals(request).pipe(map(result => result.body));
    }

    createOrUpdateNcApproval(param: NcProcessToNextStatusRequestDTO) {
        return this.angularDataService.createOrUpdateNcApproval(param).pipe(map(result => result.body));
    }

    validateApprovedGrp(param: ValidateApprovedGrpRequestDTO) {
        return this.angularDataService.validateApprovedGrp(param).pipe(map(result => result.body));
    }

    processToNextNcStatus(request: NcProcessToNextStatusRequestDTO) {
        return this.angularDataService.processToNextNcStatus(request).pipe(map(result => result.body));
    }

    getNcRecord(request: NonconformanceGetRequestDTO) {
        return this.angularDataService.getNcRecord(request).pipe(map(result => result.body));
    }

    getApprovalData(request: ApprovalGroupRequestDTO) {
        return this.angularDataService.getApprovalData(request).pipe(map(result => result.body));
    }

    getNextStatusAssignTo(request: NcProcessToNextStatusRequestDTO) {
        return this.angularDataService.getNextStatusAssignTo(request).pipe(map(result => result.body));
    }

    getSupplierDefaultContacts(request: SupplierDefaultContactRequestDTO) {
        return this.angularDataService.getSupplierDefaultContacts(request).pipe(map(result => result.body));
    }

    getApprRejectList(request: ApprRejectListRequestDTO) {
        return this.angularDataService.getApprRejectList(request).pipe(map(result => result.body));
    }

    getApprovalsGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang["REVISION"]
            },
            {
                "alignment":    'center',
                "dataField":    'presp',
                "caption":      lang["RESP_FOR_APPROVAL"],
                "cellTemplate": "prespDrillDown"
            },
            {
                "alignment": 'center',
                "dataField": 'datetimeAppr',
                "dataType":  'datetime',
                "format":    'MM/dd/yyyy hh:mm:ss a',
                "caption":   lang["TRANSACTION_COMPLETED"]
            },
            {
                "alignment":    'center',
                "dataField":    'approvedby',
                "caption":      lang["TRANSACTED_BY"],
                "cellTemplate": "approvedbyDrillDown"
            },
            {
                "alignment": 'center',
                "dataField": 'approvalStatus',
                "caption":   lang["APPROVAL_STATUS"],
            },
            {
                "alignment": 'center',
                "dataField": 'apprRejectReason',
                "caption":   lang["APPROVAL_REJECTION_REASON"]
            },
            {
                "alignment":          'center',
                "dataField":          'markNoNaAppr',
                "caption":            lang["N_A_NOT_ALLOWED"],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.markNoNaAppr == 'T') ? true : false;
                    return cellvalue;
                }
            }
        ];
        return columns;
    }

    getLoginIdGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'approvalGroup',
                "caption":   lang["APPROVAL_GROUP"]
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang["LOGIN_ID"]
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "caption":   lang["FIRST_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "caption":   lang["LAST_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'datetime',
                "format":    'MM/dd/yyyy hh:mm:ss a',
                "caption":   lang["DATE_MODIFIED"]
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["WHO_MODIFIED"]
            }

        ];
        return columns;
    }
}
