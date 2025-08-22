// LINT_TAG 8F3CDEC2E6EF57D28B90B468011D6AEC38569AE3A407BA2FC9AF456E35A8ED9C
'use strict';

import {Injectable} from "@angular/core";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})

export class WorkOrderTypeListService {

    constructor ( ) {
    }

    getListGridColumns(lang: Map< string, string > ) {
        let columns  : Array<TipGridColumn> = [
            {
				"id":	'workOrderTypeListGrid1',
                "alignment": 'center',
                "dataField": 'workOrderType',
                "caption":   lang['WORK_ORDER_TYPE']
            },
            {
				"id":	'workOrderTypeListGrid2',
                "alignment": 'center',
                "dataField": 'workOrderTypeDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
				"id":	'workOrderTypeListGrid3',
                "alignment":          'center',
                "dataField":          'autoAssignSerialNumbers',
                "caption":            lang['AUTO_ASSIGN_SERIAL_NUMBERS'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.autoAssignSerialNumbers == 'T' || data.autoAssignSerialNumbers == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'suppressAutoCreateTc',
                "caption":            lang['SUPPRESS_AUTO_CREATION_OF_TRACEABLE_CONFIGURATIONS_FOR_THIS_WO_TYPE'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.suppressAutoCreateTc == 'T' || data.suppressAutoCreateTc == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'updateUidOnReassign',
                "caption":            lang['UPDATE_UID_ON_REASSIGN'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.updateUidOnReassign == 'T' || data.updateUidOnReassign == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }

}