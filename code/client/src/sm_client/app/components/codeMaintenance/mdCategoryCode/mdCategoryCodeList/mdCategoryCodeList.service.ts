import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
  })
  export class MDCategoryCodeListService {
 
    constructor() {
    }
  
    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang["CATEGORY_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'categoryDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToCa',
                "caption":   lang["APPLIES_TO_CA"]
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToApq',
                "caption":   lang["APPLIES_TO_APQ"]
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToFme',
                "caption":   lang["APPLIES_TO_FME"]
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToRsk',
                "caption":   lang["APPLIES_TO_RSK"]
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang["REVISED_BY"]
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToCm',
                "caption":   lang["APPLIES_TO_CM"]
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToSfe',
                "caption":   lang["APPLIES_TO_SFE"]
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
