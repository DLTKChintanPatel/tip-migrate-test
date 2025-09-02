'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class ChangeDispositionListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'changeDispositionListGrid1',
                "alignment": 'center',
                "dataField": 'changeDisposition',
                "caption":   lang["CHANGE_DISPOSITION"]
            },
            {
				"id":	'changeDispositionListGrid2',
                "alignment": 'center',
                "dataField": 'changeDispositionDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
				"id":	'changeDispositionListGrid3',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
            {
				"id":	'changeDispositionListGrid4',
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang["REVISED_BY"]
            },
            {
				"id":	'changeDispositionListGrid5',
                "alignment": 'center',
                "dataType":  'date',
                "caption":   lang["DATE_REVISED"],
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
            }
        ]
        return columns;
    }
}

