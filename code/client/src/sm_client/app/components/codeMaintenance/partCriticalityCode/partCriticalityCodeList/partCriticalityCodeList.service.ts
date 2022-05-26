// LINT_TAG 7E72AB5E87C6D95EB4BBBB2832F2490F868C4B0A95C859B6230E3318F12A5188
'use strict';
import { Injectable } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { Column } from '../../../tipBasicComponents/grid/grid.component';

@Injectable({
    providedIn: 'root',
})

export class PartCriticalityCodeListService {
    dataService: DataService;
    constructor(dataService: DataService) {
        this.dataService = dataService;
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<Column> = [
            {
                alignment: 'center',
                dataField: 'partCriticalityCode',
                caption:   lang['PART_CRITICALITY']
            },
            {
                alignment: 'center',
                dataField: 'partCriticalityDesc',
                caption:   lang['DESCRIPTION']
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   lang['BUSINESS_UNIT']
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption:   lang['REVISED_BY']
            },
            {
                alignment: 'center',
                dataType:  'date',
                dataField: 'dateRevised',
                caption:   lang['DATE_REVISED'],
            }
        ]
        return columns;
    }
}