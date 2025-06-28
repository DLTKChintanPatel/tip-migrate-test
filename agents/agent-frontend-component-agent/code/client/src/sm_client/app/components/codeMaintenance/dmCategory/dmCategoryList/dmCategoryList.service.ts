'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class DmCategoryListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'dmCategoryListGrid1',
                "alignment": 'center',
                "dataField": 'dmCategory',
                "caption":   lang['DM_CATEGORY_CODE']
            },
            {
				"id":	'dmCategoryListGrid2',
                "alignment": 'center',
                "dataField": 'dmCategoryDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
				"id":	'dmCategoryListGrid3',
                "alignment":    'center',
                "dataField":    'revisedBy',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false
            },
            {
				"id":	'dmCategoryListGrid4',
                "alignment":    'center',
                "dataField":    'dateRevised',
                "caption":      lang['DATE_REVISED'],
                "allowEditing": false,
                "format":       'MM/dd/yyyy hh:mm',
                "dataType":     'date'
            },
            {
				"id":	'dmCategoryListGrid5',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
        ]
        return columns;
    }
}

