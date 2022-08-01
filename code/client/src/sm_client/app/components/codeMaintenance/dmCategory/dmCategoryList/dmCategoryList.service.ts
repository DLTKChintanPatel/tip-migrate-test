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
                "alignment": 'center',
                "dataField": 'dmCategory',
                "caption":   lang['DM_CATEGORY_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'dmCategoryDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment":    'center',
                "dataField":    'revisedBy',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'dateRevised',
                "caption":      lang['DATE_REVISED'],
                "allowEditing": false,
                "format":       'MM/dd/yyyy hh:mm',
                "dataType":     'date'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
        ]
        return columns;
    }
}

