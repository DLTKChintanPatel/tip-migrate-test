// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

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
            alignment: 'center',
            dataField: 'inspPriority',
            caption: lang['PRIORITY']
        },
        {
            alignment: 'center',
            dataField: 'partNumber',
            caption: lang['PART_NUMBER']
        },
        {
            alignment: 'center',
            dataField: 'clearDate',
            caption: lang['DATE_PRIORITY_ENDS']
        },
        {
            alignment: 'center',
            dataField: 'dateAdded',
            caption: lang['DATE_ADDED_TO_SYSTEM']
        },
        {
            alignment: 'center',
            dataField: 'addedBy',
            caption: lang['ADDED_BY']
        },
        {
            alignment: 'center',
            dataField: 'addedByName',
            caption: lang['ADDED_BY_NAME']
        },
        {
            alignment: 'center',
            dataField: 'editDate',
            caption: lang['DATE_REVISED']
        },
        {
            alignment: 'center',
            dataField: 'editBy',
            caption: lang['REVISED_BY']
        },
        {
            alignment: 'center',
            dataField: 'editByName',
            caption: lang['REVISED_BY_NAME']
        }

           
        ]
        return columns;
    }
}

