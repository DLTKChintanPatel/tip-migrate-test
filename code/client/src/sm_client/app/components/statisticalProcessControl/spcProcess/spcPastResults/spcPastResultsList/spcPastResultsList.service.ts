// LINT_TAG 58325F85377DEA5B4A69286059ED6F503DB102D994E7F512BCDBACC589E9654F
'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "../../../../../common/dataservice/angularDataService.service";
import { TipGridColumn } from "../../../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})
export class SpcPastResultsListService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns (lang: Map<string, string>) {
        let columns: Array<TipGridColumn>  = [
            {
                "alignment": 'center',
                "dataField": 'sessionSn',
                "caption":   lang["SPC_SESSION"]
            },
            {
                "alignment": 'center',
                "dataField": 'machine',
                "caption":   lang["MACHINE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang["WORK_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'receiverNum',
                "caption":   lang["RECEIVER"]
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang["PART_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang["OPERATION_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'employee',
                "caption":   lang["EMPLOYEE"]
            },
            {
                "alignment": 'center',
                "dataField": 'employeeName',
                "caption":   lang["EMPLOYEE_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'sessionDate',
                "dataType":  'date',
                "caption":   lang["DATE_OF_SESSION"]
            },
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang["CRITERIA_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang["CRITERIA_CODE_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang["REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'aql',
                "caption":   lang["AQL"]
            },
            {
                "alignment": 'center',
                "dataField": 'specMin',
                "caption":   lang["MINIMUM"]
            },
            {
                "alignment": 'center',
                "dataField": 'target',
                "caption":   lang["TARGET"]
            },
            {
                "alignment": 'center',
                "dataField": 'specMax',
                "caption":   lang["MAXIMUM"]
            },
            {
                "alignment": 'center',
                "dataField": 'units2',
                "caption":   lang["UNIT_OF_MEASURE"]
            },
            {
                "alignment": 'center',
                "dataField": 'xlcl',
                "caption":   lang["X_BAR_LOWER_LIMIT"]
            },
            {
                "alignment": 'center',
                "dataField": 'xucl',
                "caption":   lang["X_BAR_UPPER_LIMIT"]
            },
            {
                "alignment": 'center',
                "dataField": 'rlcl',
                "caption":   lang["RANGE_LOWER_LIMIT"]
            },
            {
                "alignment": 'center',
                "dataField": 'rucl',
                "caption":   lang["RANGE_UPPER_LIMIT"]
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang["WORK_CENTER"]
            },
            // {
            //     alignment: 'center',
            //     dataField: 'chartType',
            //     caption: lang.CHART_STYLE
            // }
        ];

        return columns;
    }

}

