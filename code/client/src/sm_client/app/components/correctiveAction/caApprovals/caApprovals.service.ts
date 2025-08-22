import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ApprRejectListRequestDTO } from "src/sm_client/app/common/dataservice/dto/apprRejectListRequestDTO.model";
import { CAApprovalCommentsRequestDTO } from "src/sm_client/app/common/dataservice/dto/cAApprovalCommentsRequestDTO.model";
import { CaApprovalsListRequestDTO } from "src/sm_client/app/common/dataservice/dto/caApprovalsListRequestDTO.model";
import { CaProcessRequestDTO } from "src/sm_client/app/common/dataservice/dto/caProcessRequestDTO.model";
import { CASortApprovalRequestDTO } from "src/sm_client/app/common/dataservice/dto/cASortApprovalRequestDTO.model";
import { CorrectHistListRequestDTO } from "src/sm_client/app/common/dataservice/dto/correctHistListRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: "root"
})

export class CaApprovalsService {
    constructor(private angularDataService: AngularDataService) {
    }

    getCAApprovalsData(request: CaApprovalsListRequestDTO) {
        return this.angularDataService.getCAApprovals(request).pipe(map(result => result.body));
    }

    getMemoText(request: MemoRequestDTO) {
        return this.angularDataService.getMemo(request).pipe(map(result => result.body));
    }

    sortApprovals(request: CASortApprovalRequestDTO) {
        return this.angularDataService.sortCaApprovals(request).pipe(map(result => result.body));
    }

    markNotApplicable(param: CaProcessRequestDTO) {
        return this.angularDataService.createOrUpdateCaApproval(param).pipe(map(result => result.body));
    }

    updateApprovalComment(request: CAApprovalCommentsRequestDTO) {
        return this.angularDataService.updateCAApprovalComment(request).pipe(map(result => result.body));
    }

    createOrUpdateCaApproval(param: CaProcessRequestDTO) {
        return this.angularDataService.createOrUpdateCaApproval(param).pipe(map(result => result.body));
    }

    validateApprovedGrp(param) {
        return this.angularDataService.validateApprovedGrp(param).pipe(map(result => result.body));
    }

    getSupplierDefaultContacts(request: SupplierDefaultContactRequestDTO) {
        return this.angularDataService.getSupplierDefaultContacts(request).pipe(map(result => result.body));
    }

    getCorrectHistList(request: CorrectHistListRequestDTO) {
        return this.angularDataService.getCorrectHistList(request).pipe(map(result => result.body));
    }

    getApprRejectList(request: ApprRejectListRequestDTO) {
        return this.angularDataService.getApprRejectList(request).pipe(map(result => result.body));
    }

    getApprovalsGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'revision',
                "dataType":  'string',
                "caption":   lang["REVISION"],
                "sortOrder": "desc"
            },
            {
                "alignment":    'center',
                "dataField":    'presp',
                "dataType":     'string',
                "caption":      lang["RESPONSIBLE_APPRO"],
                "cellTemplate": "prespDrillDown"
            },
            {
                "alignment": 'center',
                "dataField": 'datetimeAppr',
                "dataType":  'date',
                "caption":   lang["DATE_TIME_APPRO"]
            },
            {
                "alignment":    'center',
                "dataField":    'approvedby',
                "dataType":     'string',
                "caption":      lang["APPROVED_BY"],
                "cellTemplate": "approvedbyDrillDown"
            },
            {
                "alignment": 'center',
                "dataField": 'approvalStatus',
                "dataType":  'string',
                "caption":   lang["APPROVAL_STATUS"],
                // "dataType":  'boolean',
                // calculateCellValue: function (data) {
                //     let cellvalue = (data.approvalStatus == 'N/A') ? true : false;
                //     return cellvalue;
                // },
                // setCellValue: function (rowData, value, currentRowData) {
                //     var newValue = (value == true ? 'N/A' : null);
                //     this.defaultSetCellValue(rowData, newValue, currentRowData);
                // },
                // width: '10%'
            },
            {
                "alignment": 'center',
                "dataField": 'apprRejectReason',
                "dataType":  'string',
                "caption":   lang["APPROVAL_REJECTION_REASON"]
            },
            {
                "alignment": 'center',
                "dataField": 'asmntOrder',
                "dataType":  'number',
                "caption":   lang["TASK_SEQUENCE"],
                "sortOrder": 'asc',
                "visible":   false
            },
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
                "dataType":  'date',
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
