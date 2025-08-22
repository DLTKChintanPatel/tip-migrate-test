// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class RiPriorityByPoLineNumberListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'riPriorityByPoLineNumberListGrid1',
              alignment: 'center',
              dataField: 'inspPriority',
              caption: lang['PRIORITY']
          },
          {
				"id":	'riPriorityByPoLineNumberListGrid2',
              alignment: 'center',
              dataField: 'poNumber',
              caption: lang['PO_NUMBER']
          },
          {
				"id":	'riPriorityByPoLineNumberListGrid3',
              alignment: 'center',
              dataField: 'lineNumber',
              caption: lang['PO_LINE_NUMBER']
          },
          {
				"id":	'riPriorityByPoLineNumberListGrid4',
              alignment: 'center',
              dataField: 'clearDateText',
              caption: lang['DATE_PRIORITY_ENDS']
          },
          {
				"id":	'riPriorityByPoLineNumberListGrid5',
              alignment: 'center',
              dataField: 'dateAdded',
              dataType : 'date',
              caption: lang['DATE_ADDED_TO_SYSTEM']
          },
          {
				"id":	'riPriorityByPoLineNumberListGrid6',
              alignment: 'center',
              dataField: 'addedBy',
              caption: lang['ADDED_BY']
          },
          {
				"id":	'riPriorityByPoLineNumberListGrid7',
              alignment: 'center',
              dataField: 'addedByName',
              caption: lang['ADDED_BY_NAME']
          },
          {
				"id":	'riPriorityByPoLineNumberListGrid8',
              alignment: 'center',
              dataField: 'editDate',
              dataType : 'date',
              caption: lang['DATE_REVISED']
          },
          {
				"id":	'riPriorityByPoLineNumberListGrid9',
              alignment: 'center',
              dataField: 'editBy',
              caption: lang['REVISED_BY']
          },
          {
				"id":	'riPriorityByPoLineNumberListGrid10',
              alignment: 'center',
              dataField: 'editByName',
              caption: lang['REVISED_BY_NAME']
          }
      ]
        return columns;
    }
}

