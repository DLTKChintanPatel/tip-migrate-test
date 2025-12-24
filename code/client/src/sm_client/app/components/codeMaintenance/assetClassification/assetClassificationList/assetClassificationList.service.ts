'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class AssetClassificationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'assetClassificationListGrid1',
                "alignment": 'center',
                "dataField": 'toolClass',
                "caption":   lang["ASSET_CLASSIFICATION"]
            },
            {
				"id":	'assetClassificationListGrid2',
                "alignment": 'center',
                "dataField": 'toolClassDesc',
                "caption":   lang["DESCRIPTION"]

            },
            {
				"id":	'assetClassificationListGrid3',
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang["REVISED_BY"]
            },
            {
				"id":	'assetClassificationListGrid4',
                "alignment": 'center',
                "dataType":  'date',
                "caption":   lang["DATE_REVISED"],
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
            },
            {
				"id":	'assetClassificationListGrid5',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            }
        ]
        return columns;
    }
}

