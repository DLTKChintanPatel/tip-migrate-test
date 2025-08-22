// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class CaHumanFactoryCategoryListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'caHumanFactoryCategoryListGrid1',
            "alignment": 'center',
            "dataField": 'humanFactorCategory',
            "caption":   lang["HUMAN_FACTORY_CATEGORY"]
        },
        {
				"id":	'caHumanFactoryCategoryListGrid2',
            "alignment": 'center',
            "dataField": 'humanFactorCategoryDesc',
            "caption":   lang["DESCRIPTION"]
        },
        {
				"id":	'caHumanFactoryCategoryListGrid3',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang["BUSINESS_UNIT"]
        },
        {
				"id":	'caHumanFactoryCategoryListGrid4',
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   lang["REVISED_BY"]
        },
        {
				"id":	'caHumanFactoryCategoryListGrid5',
            "alignment": 'center',
            "dataType":  'date',
            "dataField": 'dateRevised',
            "format":    'MM/dd/yyyy HH:mm:ss',
            "caption":   lang["DATE_REVISED"]
        }
        ]
        return columns;
    }
}

