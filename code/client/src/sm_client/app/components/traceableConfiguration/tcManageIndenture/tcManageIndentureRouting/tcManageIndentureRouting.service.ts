'use strict';

import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})

export class TcManageIndentureRoutingService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getTcRoutingListGridColumns(lang : Map<string, string>) : Array<TipGridColumn> {
        return  [
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang['STEP_ORDER']
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   lang['STEP_ORDER_DESC']
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang['OPERATION_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'launchExternalType',
                "caption":   lang['OPERATION_METHOD']
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang['SUB_STEP_ORDER']
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMfg',
                "caption":   lang['MFG_COMPLETION_QTY']
            },
            {
                "alignment": 'center',
                "dataField": 'qtyAccepted',
                "caption":   lang['ACCEPTED_QTY']
            },
            {
                "alignment": 'center',
                "dataField": 'qtyScrap',
                "caption":   lang['SCRAPPED_QTY']
            },
            {
                "alignment": 'center',
                "dataField": 'qtyNcr',
                "caption":   lang['NCR_QTY']
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderQty',
                "caption":   lang['TOTAL_QTY']
            },
            {
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            lang['INSPECTION'],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    return (data.opControlInspection == 'T' || data.opControlInspection == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlManufacturing',
                "caption":            lang['MANUFACTURING'],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    return (data.opControlManufacturing == 'T' || data.opControlManufacturing == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlOsp',
                "caption":            lang['OSP'],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    return (data.opControlOsp == 'T' || data.opControlOsp == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'reworkStep',
                "caption":            lang['REWORK_STEP'],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    return (data.reworkStep == 'T' || data.reworkStep == true);
                }
            },
            {
                "alignment": 'center',
                "dataField": 'reworkType',
                "caption":   lang['REWORK_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'deptCode',
                "caption":   lang['DEPARTMENT_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang['WORK_CENTER']
            },
            {
                "alignment": 'center',
                "dataField": 'operationHours',
                "caption":   lang['OPERATION_HOURS']
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "caption":   lang['ALTERNATE_OPERATION']
            },
            {
                "alignment": 'center',
                "dataField": 'priorityOverrideType',
                "caption":   lang['PRIORITY_OVERRIDE_TYPE']
            }
        ];
    }
}