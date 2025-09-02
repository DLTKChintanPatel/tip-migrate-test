'use strict';

import { Injectable } from '@angular/core';
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})
export class ComplaintCodeListService {
    
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'complaintCodeListGrid1',
                "alignment": 'center',
                "dataField": 'complaintCode',
                "caption":   lang['COMPLAINT_CODE']
            },
            {
				"id":	'complaintCodeListGrid2',
                "alignment": 'center',
                "dataField": 'complaintDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
				"id":	'complaintCodeListGrid3',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
            {
				"id":	'complaintCodeListGrid4',
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang['REVISED_BY']
            },
            {
				"id":	'complaintCodeListGrid5',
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