// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class AssetLimitationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'assetLimitationListGrid1',
            "alignment": 'center',
            "dataField": 'toolLimitationCode',
            "caption":   lang["ASSET_LIMITATION"]
        },
        {
				"id":	'assetLimitationListGrid2',
            "alignment": 'center',
            "dataField": 'toolLimitationDesc',
            "caption":   lang["DESCRIPTION"]

        },
        {
				"id":	'assetLimitationListGrid3',
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   lang["REVISED_BY"]

        },
        {
				"id":	'assetLimitationListGrid4',
            "alignment": 'center',
            "dataType":  'date',
            "caption":   lang["DATE_REVISED"],
            "dataField": 'dateRevised',
            "format":    'MM/dd/yyyy HH:mm:ss',
        },
        {
				"id":	'assetLimitationListGrid5',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang["BUSINESS_UNIT"]

        }
        ]
        return columns;
    }
}

