'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class AssetCategoryListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'assetCategoryListGrid1',
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang["ASSET_CATEGORY"]
            },
            {
				"id":	'assetCategoryListGrid2',
                "alignment": 'center',
                "dataField": 'categoryDesc',
                "caption":   lang["DESCRIPTION"]

            },
            {
				"id":	'assetCategoryListGrid3',
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang["REVISED_BY"]

            },
            {
				"id":	'assetCategoryListGrid4',
                "alignment": 'center',
                "dataType":  'date',
                "caption":   lang["DATE_REVISED"],
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
            },
            {
				"id":	'assetCategoryListGrid5',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            }
        ]
        return columns;
    }
}

