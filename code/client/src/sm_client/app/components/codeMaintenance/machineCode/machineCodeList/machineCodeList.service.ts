'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class MachineCodeListService {
    constructor() {
    
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'machineCodeListGrid1',
                alignment: 'center',
                dataField: 'machine',
                caption:   lang['MACHINE']
            },
            {
				"id":	'machineCodeListGrid2',
                alignment: 'center',
                dataField: 'machineDesc',
                caption:   lang['DESCRIPTION']
            },
            {
				"id":	'machineCodeListGrid3',
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   lang['BUSINESS_UNIT']
            },
            {
				"id":	'machineCodeListGrid4',
                alignment: 'center',
                dataField: 'revisedBy',
                caption:   lang['REVISED_BY']
            },
            {
				"id":	'machineCodeListGrid5',
                alignment: 'center',
                dataField: 'dateRevised',
                caption:   lang['DATE_REVISED']
            }
        ];
        return columns;
    }
}