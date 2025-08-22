// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class DefectLocationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'defectLocationListGrid1',
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   lang["DEFECT_LOCATION"]
            },
            {
				"id":	'defectLocationListGrid2',
                "alignment": 'center',
                "dataField": 'defectLocDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
				"id":	'defectLocationListGrid3',
                "alignment":          'center',
                "dataField":          'appliesToCa',
                "caption":            lang["APPLIES_TO_CA"],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToCa == 'T' || data.appliesToCa == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToIp',
                "caption":            lang["APPLIES_TO_IP"],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToIp == 'T' || data.appliesToIp == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNc',
                "caption":            lang["APPLIES_TO_NC"],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToNc == 'T' || data.appliesToNc == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToRi',
                "caption":            lang["APPLIES_TO_RI"],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToRi == 'T' || data.appliesToRi == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToSfe',
                "caption":            lang["APPLIES_TO_SFE"],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToSfe == 'T' || data.appliesToSfe == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang["REVISED_BY"]
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang["DATE_REVISED"]
            }
        ];
        return columns;
    }
}

