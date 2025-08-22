// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class ProcedureCodeListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'procedureCodeListGrid1',
            "alignment": 'center',
            "dataField": 'commRefNum',
            "caption":   lang["PROCEDURE_CODE"]
        },
        {
				"id":	'procedureCodeListGrid2',
            "alignment": 'center',
            "dataField": 'commDesc',
            "caption":   lang["DESCRIPTION"]

        },
        {
				"id":	'procedureCodeListGrid3',
            "alignment":          'center',
            "dataField":          'appliesToCalibration',
            "caption":            lang["CALIBRATION"],
            "calculateCellValue": function (data) {
                let cellvalue = (data.appliesToCalibration == 'T' || data.appliesToCalibration == true) ? true : false;
                return cellvalue;
            },

        },
        {
            "alignment":          'center',
            "dataField":          'appliesToPm',
            "caption":            lang["PREVENTIVE_MAINTENANCE"],
            "calculateCellValue": function (data) {
                let cellvalue = (data.appliesToPm == 'T' || data.appliesToPm == true) ? true : false;
                return cellvalue;
            },

        },
        {
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   lang["REVISED_BY"]
        },
        {
            "alignment": 'center',
            "dataType":  'date',
            "caption":   lang["DATE_REVISED"],
            "dataField": 'dateRevised',
            "format":    'MM/dd/yyyy HH:mm:ss',
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang["BUSINESS_UNIT"]
        },
        ]
        return columns;
    }
}

