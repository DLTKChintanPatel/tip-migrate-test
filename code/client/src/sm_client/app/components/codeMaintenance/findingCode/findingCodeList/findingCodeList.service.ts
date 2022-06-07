import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
  })
  export class FindingCodeListService {
 
    constructor() {
    }
  
    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'findingCode',
                "caption":   lang["FINDING_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'findingCodeDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
                "alignment":          'center',
                "dataField":          'isReplacementFinding',
                "caption":            lang["REPLACEMENT_FINDING"],
                "dataType":           'boolean',
                "calculateCellValue": (data) => data.isReplacementFinding === 'T'
            },
            {
                "alignment":          'center',
                "dataField":          'isDfltReplacementFinding',
                "caption":            lang["DEFAULT_MANDATORY_REPLACEMENT"],
                "dataType":           'boolean',
                "calculateCellValue": (data) => data.isDfltReplacementFinding === 'T'
            },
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
                "dataField": 'dateRevised',
                "caption":   lang["DATE_REVISED"]
            }
        ];
        return columns;
    }
}
