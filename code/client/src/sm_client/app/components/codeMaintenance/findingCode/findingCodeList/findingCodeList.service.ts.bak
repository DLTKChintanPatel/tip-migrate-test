import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
  })
  export class FindingCodeListService {
 
    constructor() {
    }
  
    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'findingCodeListGrid1',
                "alignment": 'center',
                "dataField": 'findingCode',
                "caption":   lang["FINDING_CODE"]
            },
            {
				"id":	'findingCodeListGrid2',
                "alignment": 'center',
                "dataField": 'findingCodeDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
				"id":	'findingCodeListGrid3',
                "alignment":          'center',
                "dataField":          'isReplacementFinding',
                "caption":            lang["REPLACEMENT_FINDING"],
                "dataType":           'boolean',
                "calculateCellValue": (data) => data.isReplacementFinding === 'T'
            },
            {
				"id":	'findingCodeListGrid4',
                "alignment":          'center',
                "dataField":          'isDfltReplacementFinding',
                "caption":            lang["DEFAULT_MANDATORY_REPLACEMENT"],
                "dataType":           'boolean',
                "calculateCellValue": (data) => data.isDfltReplacementFinding === 'T'
            },
            {
				"id":	'findingCodeListGrid5',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
            {
				"id":	'findingCodeListGrid6',
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang["REVISED_BY"]
            },
            {
				"id":	'findingCodeListGrid7',
                "alignment": 'center',
                "dataField": 'dateRevised',
                "caption":   lang["DATE_REVISED"]
            }
        ];
        return columns;
    }
}
