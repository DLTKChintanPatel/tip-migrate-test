// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class RiPriorityByProjectListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'riPriorityByProjectListGrid1',
            alignment: 'center',
            dataField: 'inspPriority',
            caption: lang['PRIORITY']
        },
        {
				"id":	'riPriorityByProjectListGrid2',
            alignment: 'center',
            dataField: 'project',
            caption: lang['PROJECT']
        },
        {
				"id":	'riPriorityByProjectListGrid3',
            alignment: 'center',
            dataField: 'clearDate',
            caption: lang['DATE_PRIORITY_ENDS']
        },
        {
				"id":	'riPriorityByProjectListGrid4',
            alignment: 'center',
            dataField: 'dateAdded',
            dataType : 'date',
            caption: lang['DATE_ADDED_TO_SYSTEM']
        },
        {
				"id":	'riPriorityByProjectListGrid5',
            alignment: 'center',
            dataField: 'addedBy',
            caption: lang['ADDED_BY']
        },
        {
				"id":	'riPriorityByProjectListGrid6',
            alignment: 'center',
            dataField: 'addedByName',
            caption: lang['ADDED_BY_NAME']
        },
        {
				"id":	'riPriorityByProjectListGrid7',
            alignment: 'center',
            dataField: 'editDate',
            dataType : 'date',
            caption: lang['DATE_REVISED']
        },
        {
				"id":	'riPriorityByProjectListGrid8',
            alignment: 'center',
            dataField: 'editBy',
            caption: lang['REVISED_BY']
        },
        {
				"id":	'riPriorityByProjectListGrid9',
            alignment: 'center',
            dataField: 'editByName',
            caption: lang['REVISED_BY_NAME']
        }
        ]
        return columns;
    }
}

