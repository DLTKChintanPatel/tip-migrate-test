// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../../tipBasicComponents/grid/grid.types';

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
              "alignment": 'center',
              "dataField": 'itemNumber',
              "caption":   lang['CONSUMABLE_ITEM']
          },
          {
              "alignment": 'center',
              "dataField": 'gtype',
              "caption":   lang['TOOL_TYPE']
          },
          {
              "alignment": 'center',
              "dataField": 'stockRoom',
              "caption":   lang['STOCK_ROOM']
          },
          {
              "alignment": 'center',
              "dataField": 'transQty',
              "caption":   lang['TRANSACTION_QUANTITY']
          },
          {
              "alignment": 'center',
              "dataField": 'unitOfMeasure',
              "caption":   lang['UNIT_OF_MEASURE']
          },
          {
              "alignment": 'center',
              "dataType":  'date',
              "dataField": 'transDate',
              "format":    'MM/dd/yyyy HH:mm:ss',
              "caption":   lang['DATE_TRANSACTED']
          },
          {
              "alignment": 'center',
              "dataField": 'transBy',
              "caption":   lang['TRANSACTION_BY']
          },
          {
              "alignment": 'center',
              "dataField": 'workOrder',
              "caption":   lang['WORK_ORDER']
          },
          {
              "alignment": 'center',
              "dataField": 'transStatus',
              "caption":   lang['TRANSACTION_STATUS']
          },
          {
              "alignment": 'center',
              "dataField": 'cost',
              "caption":   lang['COST']
          },
          {
              "alignment": 'center',
              "dataField": 'extendedCost',
              "caption":   lang['EXTENDED_COST']
          }
      ];
        return columns;
    }
}

