// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class RiPriorityByPartNumberListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'riPriorityByPartNumberListGrid1',
            alignment: 'center',
            dataField: 'inspPriority',
            caption: lang['PRIORITY']
        },
        {
				"id":	'riPriorityByPartNumberListGrid2',
            alignment: 'center',
            dataField: 'partNumber',
            caption: lang['PART_NUMBER']
        },
        {
				"id":	'riPriorityByPartNumberListGrid3',
            alignment: 'center',
            dataField: 'clearDate',
            caption: lang['DATE_PRIORITY_ENDS']
        },
        {
				"id":	'riPriorityByPartNumberListGrid4',
            alignment: 'center',
            dataField: 'dateAdded',
            caption: lang['DATE_ADDED_TO_SYSTEM']
        },
        {
				"id":	'riPriorityByPartNumberListGrid5',
            alignment: 'center',
            dataField: 'addedBy',
            caption: lang['ADDED_BY']
        },
        {
				"id":	'riPriorityByPartNumberListGrid6',
            alignment: 'center',
            dataField: 'addedByName',
            caption: lang['ADDED_BY_NAME']
        },
        {
				"id":	'riPriorityByPartNumberListGrid7',
            alignment: 'center',
            dataField: 'editDate',
            caption: lang['DATE_REVISED']
        },
        {
				"id":	'riPriorityByPartNumberListGrid8',
            alignment: 'center',
            dataField: 'editBy',
            caption: lang['REVISED_BY']
        },
        {
				"id":	'riPriorityByPartNumberListGrid9',
            alignment: 'center',
            dataField: 'editByName',
            caption: lang['REVISED_BY_NAME']
        }

        ]
        return columns;
    }
}

