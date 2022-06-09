'use strict';


import { Injectable } from '@angular/core';
import {TipGridColumn} from "../../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})
export class ComplaintCodeListService {
    
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'complaintCode',
                "caption":   lang['COMPLAINT_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'complaintDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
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
            }
        ];
        return columns;
    }
}