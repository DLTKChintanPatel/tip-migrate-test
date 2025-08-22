'use strict';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})  
export class CorrectiveActionCodeListService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'correctiveActionCodeListGrid1',
                "alignment": 'center',
                "dataField": 'correctCode',
                "caption":   lang["CORRECTIVE_ACTION_CODE"]
            },
            {
				"id":	'correctiveActionCodeListGrid2',
                "alignment": 'center',
                "dataField": 'correctLongDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
				"id":	'correctiveActionCodeListGrid3',
                "alignment":          'center',
                "dataField":          'appliesToFracas',
                "caption":            lang["APPLIES_TO_FRACAS"],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToFracas == 'T' || data.appliesToFracas == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'caTrace',
                "caption":            lang["APPLIES_TO_CA"],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.caTrace == 'T' || data.caTrace == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'chTrace',
                "caption":            lang["APPLIES_TO_CH"],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.chTrace == 'T' || data.chTrace == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'ncTrace',
                "caption":            lang["APPLIES_TO_NC"],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.ncTrace == 'T' || data.ncTrace == true) ? true : false;
                    return cellvalue;
                },
            },
            // {
            //     "alignment":          'center',
            //     "dataField":          'appliesToSpr',
            //     "caption":            lang["APPLIES_TO_SPR"],
            //     "calculateCellValue": function (data) {
            //         let cellvalue = (data.appliesToSpr == 'T' || data.appliesToSpr == true) ? true : false;
            //         return cellvalue;
            //     },
            // },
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
                "caption":   lang["DATE_REVISED"],
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
            }
        ];
        return columns;
    }
}