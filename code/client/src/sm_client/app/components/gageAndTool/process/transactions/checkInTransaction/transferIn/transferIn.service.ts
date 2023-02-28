// LINT_TAG 2C149C4220026F81ACCF6C2CC0FEE12ED481762C9E53C561C93B6FD619C5102F
'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipTreeListColumn } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types";

@Injectable({
    providedIn: 'root',
})

export class CheckInTransactionTransferInService {
    constructor(public angulardataService: AngularDataService) {
    }

    getTreeListColumns(lang: Map<string, string>): Array<TipTreeListColumn> {
        let columns: Array<TipTreeListColumn> = [
            {
                "alignment": 'left',
                "dataField": 'toolNum',
                "caption":   lang['ASSET_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'testStationNum',
                "caption":   lang['TEST_STATION_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'outToolType',
                "caption":   lang['OUT_TOOL_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'outStockRoom',
                "caption":   lang['OUT_STOCK_ROOM']
            },
            {
                "alignment": 'center',
                "dataField": 'outLocation',
                "caption":   lang['OUT_STOCK_ROOM_LOCATION']
            },
            {
                "alignment": 'center',
                "dataField": 'outQty',
                "caption":   lang['OUT_QUANTITY']
            },
            {
                "alignment": 'center',
                "dataField": 'inToolType',
                "caption":   lang['IN_TOOL_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'inStockRoom',
                "caption":   lang['IN_STOCK_ROOM']
            },
            {
                "alignment": 'center',
                "dataField": 'inLocation',
                "caption":   lang['IN_STOCK_ROOM_LOCATION']
            },
            {
                "alignment": 'center',
                "dataField": 'inQty',
                "caption":   lang['IN_QUANTITY']
            },
            {
                "alignment": 'center',
                "dataField": 'outEmployee',
                "caption":   lang['OUT_EMPLOYEE']
            },
            {
                "alignment": 'center',
                "dataField": 'outEmployeeFirstName',
                "caption":   lang['OUT_EMPLOYEE_FIRST_NAME']
            },
            {
                "alignment": 'center',
                "dataField": 'outEmployeeLastName',
                "caption":   lang['OUT_EMPLOYEE_LAST_NAME']
            },
            {
                "alignment": 'center',
                "dataField": 'outEmployeeDepartment',
                "caption":   lang['OUT_EMPLOYEE_DEPARTMENT']
            },
            {
                "alignment": 'center',
                "dataField": 'outEmployeeWorkShift',
                "caption":   lang['OUT_EMPLOYEE_WORKSHIFT']
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang['PART_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang['PART_DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang['PART_REVISION']
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'calDueDate',
                "caption":   lang['DATE_NEXT_CALIBRATION_DUE']
            },
            {
                "alignment": 'center',
                "dataField": 'unitOfMeasure',
                "caption":   lang['UNIT_OF_MEASURE']
            },
            {
                "alignment": 'center',
                "dataField": '???',
                "caption":   lang['QUANTITY_ON_HAND']
            },
            {
                "alignment": 'center',
                "dataField": 'gtStatusCode',
                "caption":   lang['ASSET_STATUS']
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang['SKILL_LEVEL']
            },
            {
                "alignment": 'center',
                "dataField": 'recalcCalDue',
                "caption":   lang['RECALCULATE_CALIBRATION_DUE_DATE']
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'statusCodeDate',
                "caption":   lang['DATE_STATUS_REVISED']
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'recalcCalStatusDate',
                "caption":   lang['RECALCULATE_CALIBRATION_STATUS_DATE']
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'outDate',
                "caption":   lang['DATE_TRANSFERED_OUT']
            },
            // {
            //     alignment: 'center',
            //     dataField: '???',
            //     caption: lang['QUANTITY_ON_HAND']
            // },
            // {
            //     alignment: 'center',
            //     dataField: '???',
            //     caption: lang['ASSET_STATUS']
            // },
            {
                "alignment": 'center',
                "dataField": '???',
                "caption":   lang['MAINTENANCE_DETAILS_NEEDED']
            },
            {
                "alignment": 'center',
                "dataField": '???',
                "caption":   lang['MAINTENANCE_DETAILS_UPDATED']
            },
        ];
        return columns;
    }
}
