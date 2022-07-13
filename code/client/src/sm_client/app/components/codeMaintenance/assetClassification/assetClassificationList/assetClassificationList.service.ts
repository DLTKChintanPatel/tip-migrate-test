'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class AssetClassificationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'toolClass',
                "caption":   lang["ASSET_CLASSIFICATION"]
            },
            {
                "alignment": 'center',
                "dataField": 'toolClassDesc',
                "caption":   lang["DESCRIPTION"]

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
            }
        ]
        return columns;
    }
}

