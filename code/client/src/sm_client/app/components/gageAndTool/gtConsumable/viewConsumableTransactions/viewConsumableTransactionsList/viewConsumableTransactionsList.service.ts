// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class ViewConsumableTransactionsListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'viewConsumableTransactionsListGrid1',
              "alignment": 'center',
              "dataField": 'itemNumber',
              "caption":   lang['CONSUMABLE_ITEM']
          },
          {
				"id":	'viewConsumableTransactionsListGrid2',
              "alignment": 'center',
              "dataField": 'gtype',
              "caption":   lang['TOOL_TYPE']
          },
          {
				"id":	'viewConsumableTransactionsListGrid3',
              "alignment": 'center',
              "dataField": 'stockRoom',
              "caption":   lang['STOCK_ROOM']
          },
          {
				"id":	'viewConsumableTransactionsListGrid4',
              "alignment": 'center',
              "dataField": 'transQty',
              "caption":   lang['TRANSACTION_QUANTITY']
          },
          {
				"id":	'viewConsumableTransactionsListGrid5',
              "alignment": 'center',
              "dataField": 'unitOfMeasure',
              "caption":   lang['UNIT_OF_MEASURE']
          },
          {
				"id":	'viewConsumableTransactionsListGrid6',
              "alignment": 'center',
              "dataType":  'date',
              "dataField": 'transDate',
              "format":    'MM/dd/yyyy HH:mm:ss',
              "caption":   lang['DATE_TRANSACTED']
          },
          {
				"id":	'viewConsumableTransactionsListGrid7',
              "alignment": 'center',
              "dataField": 'transBy',
              "caption":   lang['TRANSACTION_BY']
          },
          {
				"id":	'viewConsumableTransactionsListGrid8',
              "alignment": 'center',
              "dataField": 'workOrder',
              "caption":   lang['WORK_ORDER']
          },
          {
				"id":	'viewConsumableTransactionsListGrid9',
              "alignment": 'center',
              "dataField": 'transStatus',
              "caption":   lang['TRANSACTION_STATUS']
          },
          {
				"id":	'viewConsumableTransactionsListGrid10',
              "alignment": 'center',
              "dataField": 'cost',
              "caption":   lang['COST']
          },
          {
				"id":	'viewConsumableTransactionsListGrid11',
              "alignment": 'center',
              "dataField": 'extendedCost',
              "caption":   lang['EXTENDED_COST']
          }
      ];
        return columns;
    }
}

