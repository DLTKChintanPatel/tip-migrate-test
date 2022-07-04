'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class AssetCriticalityCodeListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'toolCriticalityCode',
                "caption":   lang["ASSET_CRITICALITY_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'toolCriticalityDesc',
                "caption":   lang["DESCRIPTION"]

            },
            {
                "alignment":          'center',
                "dataField":          'isDefault',
                "caption":            lang['DEFAULT'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.isDefault == 'T' || data.isDefault == true) ? true : false;
                    return cellvalue;
                },

            },
            {
                "alignment": 'center',
                "dataField": 'priority',
                "caption":   lang['PRIORITY'],
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang['REVISED_BY']

            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "caption":   lang['DATE_REVISED'],
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ]
        return columns;
    }
}

