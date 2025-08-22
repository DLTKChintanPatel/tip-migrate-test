// LINT_TAG 7E72AB5E87C6D95EB4BBBB2832F2490F868C4B0A95C859B6230E3318F12A5188
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class PartCriticalityCodeListService {
    constructor() {
    
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'partCriticalityCodeListGrid1',
                alignment: 'center',
                dataField: 'partCriticalityCode',
                caption:   lang['PART_CRITICALITY']
            },
            {
				"id":	'partCriticalityCodeListGrid2',
                alignment: 'center',
                dataField: 'partCriticalityDesc',
                caption:   lang['DESCRIPTION']
            },
            {
				"id":	'partCriticalityCodeListGrid3',
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   lang['BUSINESS_UNIT']
            },
            {
				"id":	'partCriticalityCodeListGrid4',
                alignment: 'center',
                dataField: 'revisedBy',
                caption:   lang['REVISED_BY']
            },
            {
				"id":	'partCriticalityCodeListGrid5',
                alignment: 'center',
                dataType:  'date',
                dataField: 'dateRevised',
                caption:   lang['DATE_REVISED'],
            }
        ]
        return columns;
    }
}