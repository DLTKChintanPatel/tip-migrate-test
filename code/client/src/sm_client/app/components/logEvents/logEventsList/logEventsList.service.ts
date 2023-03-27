// LINT_TAG 1CE727958BD593CA70A478E7742C7B456E7324CCE0551C1E951B9D6B7D860CF
'use strict';

import { Injectable } from "@angular/core";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";


@Injectable({
    providedIn: 'root',
})
export class LogEventsListService {
    constructor ( ) {

    }

    getListGridColumns(lang: Map<string, string>) : Array<TipGridColumn> {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "dataType":  'string',
                "caption":   lang["PART_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "dataType":  'string',
                "caption":   lang["DESCRIPTION"]
            },
            {
                "alignment":          'center',
                "dataField":          'traceBySerialNumber',
                "dataType":           'boolean',
                "caption":            lang["TRACE_BY_SERIAL_NUMBER"],
                "calculateCellValue": (data) => {
                    return (data.traceBySerialNumber == 'T' || data.traceBySerialNumber == true);
                }
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "dataType":  'string',
                "caption":   lang["SERIAL_NUMBER"]
            },
            {
                "alignment":    'center',
                "dataField":    'partPlanner',
                "dataType":     'string',
                "caption":      lang["PLANNER"],
                "cellTemplate": "plannerViewTemplate"
            },
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "dataType":  'string',
                "caption":   lang["COMMODITY_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'prodGroup',
                "dataType":  'string',
                "caption":   lang["PRODUCT_GROUP"]
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["REVISED_BY"]
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateModified',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang["DATE_REVISED"]
            }
        ];
        return columns;
    }

}

