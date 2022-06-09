import { Injectable } from "@angular/core";
import { GPlanningApprovalType } from "src/sm_client/app/common/dataservice/domain/gPlanningApprovalType.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: "root"
})
export class PlanningApprovalTypeListService {

    getPlanningApprovalTypeListGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'planningApprovalType',
                "caption": lang.APPROVAL_TYPE,
            },
            {
                "alignment": 'center',
                "dataField": 'planningApprovalDesc',
                "caption": lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption": lang.REVISED_BY,
            },
            {
                "alignment": 'center',
                "dataField": 'requireCompleteCm',
                "caption": lang.REQUIRE_COMPLETE_CM_RECORD_FOR_MFG_PLAN_REVISION_APPROVAL,
                "dataType": 'boolean',
                "calculateCellValue": function (data: GPlanningApprovalType) {
                    let value = data.requireCompleteCm == 'T';
                    return value;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption": lang.DATE_REVISED,
                "format": 'MM/dd/yyyy hh:mm a',
                "dataType": 'date'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption": lang.BUSINESS_UNIT,
            },
        ];
        return columns;
    }
}
