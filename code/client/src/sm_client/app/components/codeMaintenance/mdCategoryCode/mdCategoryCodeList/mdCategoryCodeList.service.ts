import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
  })
  export class MDCategoryCodeListService {
 
    constructor() {
    }
  
    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'mdCategoryCodeListGrid1',
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang["CATEGORY_CODE"]
            },
            {
				"id":	'mdCategoryCodeListGrid2',
                "alignment": 'center',
                "dataField": 'categoryDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
				"id":	'mdCategoryCodeListGrid3',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
            {
				"id":	'mdCategoryCodeListGrid4',
                "alignment": 'center',
                "dataField": 'appliesToCa',
                "caption":   lang["APPLIES_TO_CA"]
            },
            {
				"id":	'mdCategoryCodeListGrid5',
                "alignment": 'center',
                "dataField": 'appliesToApq',
                "caption":   lang["APPLIES_TO_APQ"]
            },
            {
				"id":	'mdCategoryCodeListGrid6',
                "alignment": 'center',
                "dataField": 'appliesToFme',
                "caption":   lang["APPLIES_TO_FME"]
            },
            {
				"id":	'mdCategoryCodeListGrid7',
                "alignment": 'center',
                "dataField": 'appliesToRsk',
                "caption":   lang["APPLIES_TO_RSK"]
            },
            {
				"id":	'mdCategoryCodeListGrid8',
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang["REVISED_BY"]
            },
            {
				"id":	'mdCategoryCodeListGrid9',
                "alignment": 'center',
                "dataField": 'appliesToCm',
                "caption":   lang["APPLIES_TO_CM"]
            },
            {
				"id":	'mdCategoryCodeListGrid10',
                "alignment": 'center',
                "dataField": 'appliesToSfe',
                "caption":   lang["APPLIES_TO_SFE"]
            },
            {
				"id":	'mdCategoryCodeListGrid11',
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
