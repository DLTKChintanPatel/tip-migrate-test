// LINT_TAG 58325F85377DEA5B4A69286059ED6F503DB102D994E7F512BCDBACC589E9654F
'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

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
				"id":	'spcPastResultsListGrid1',
                "alignment": 'center',
                "dataField": 'sessionSn',
                "caption":   lang["SPC_SESSION"]
            },
            {
				"id":	'spcPastResultsListGrid2',
                "alignment": 'center',
                "dataField": 'machine',
                "caption":   lang["MACHINE_CODE"]
            },
            {
				"id":	'spcPastResultsListGrid3',
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang["WORK_ORDER"]
            },
            {
				"id":	'spcPastResultsListGrid4',
                "alignment": 'center',
                "dataField": 'receiverNum',
                "caption":   lang["RECEIVER"]
            },
            {
				"id":	'spcPastResultsListGrid5',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"]
            },
            {
				"id":	'spcPastResultsListGrid6',
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang["PART_DESCRIPTION"]
            },
            {
				"id":	'spcPastResultsListGrid7',
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang["OPERATION_CODE"]
            },
            {
				"id":	'spcPastResultsListGrid8',
                "alignment": 'center',
                "dataField": 'employee',
                "caption":   lang["EMPLOYEE"]
            },
            {
				"id":	'spcPastResultsListGrid9',
                "alignment": 'center',
                "dataField": 'employeeName',
                "caption":   lang["EMPLOYEE_NAME"]
            },
            {
				"id":	'spcPastResultsListGrid10',
                "alignment": 'center',
                "dataField": 'sessionDate',
                "dataType":  "datetime",
                "format":    'MM/dd/yyyy hh:mm:ss a',
                "caption":   lang["DATE_OF_SESSION"]
            },
            {
				"id":	'spcPastResultsListGrid11',
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang["CRITERIA_CODE"]
            },
            {
				"id":	'spcPastResultsListGrid12',
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang["CRITERIA_CODE_DESCRIPTION"]
            },
            {
				"id":	'spcPastResultsListGrid13',
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang["REVISION"]
            },
            {
				"id":	'spcPastResultsListGrid14',
                "alignment": 'center',
                "dataField": 'aql',
                "caption":   lang["AQL"]
            },
            {
				"id":	'spcPastResultsListGrid15',
                "alignment": 'center',
                "dataField": 'specMin',
                "caption":   lang["MINIMUM"]
            },
            {
				"id":	'spcPastResultsListGrid16',
                "alignment": 'center',
                "dataField": 'target',
                "caption":   lang["TARGET"]
            },
            {
				"id":	'spcPastResultsListGrid17',
                "alignment": 'center',
                "dataField": 'specMax',
                "caption":   lang["MAXIMUM"]
            },
            {
				"id":	'spcPastResultsListGrid18',
                "alignment": 'center',
                "dataField": 'units2',
                "caption":   lang["UNIT_OF_MEASURE"]
            },
            {
				"id":	'spcPastResultsListGrid19',
                "alignment": 'center',
                "dataField": 'xlcl',
                "caption":   lang["X_BAR_LOWER_LIMIT"]
            },
            {
				"id":	'spcPastResultsListGrid20',
                "alignment": 'center',
                "dataField": 'xucl',
                "caption":   lang["X_BAR_UPPER_LIMIT"]
            },
            {
				"id":	'spcPastResultsListGrid21',
                "alignment": 'center',
                "dataField": 'rlcl',
                "caption":   lang["RANGE_LOWER_LIMIT"]
            },
            {
				"id":	'spcPastResultsListGrid22',
                "alignment": 'center',
                "dataField": 'rucl',
                "caption":   lang["RANGE_UPPER_LIMIT"]
            },
            {
				"id":	'spcPastResultsListGrid23',
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang["WORK_CENTER"]
            },
            {
				"id":	'spcPastResultsListGrid24',
                "alignment": 'center',
                "dataField": 'modLinkSn',
                "caption":   lang["INSPECTION_SN"],
                "cellTemplate": "inspectionSnTemplate"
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

