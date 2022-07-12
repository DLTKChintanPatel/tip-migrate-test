// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../../tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class ConsumableInventoryListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
              alignment: 'center',
              dataField: 'itemNumber',
              caption:   lang['CONSUMABLE_ITEM']
          },
          {
              alignment: 'center',
              dataField: 'itemDesc',
              caption:   lang['DESCRIPTION']
          },
          {
              alignment: 'center',
              dataField: 'location',
              caption:   lang['STOCK_ROOM_LOCATION']
          },
          {
              alignment: 'center',
              dataField: 'reorder',
              caption:   lang['REORDER_POINT']
          },
          {
              alignment: 'center',
              dataField: 'reorderQty',
              caption:   lang['REORDER_QUANTITY']
          },
          {
              alignment: 'center',
              dataField: 'qtyOnHand',
              caption:   lang['QUANTITY_ON_HAND']
          },
          {
              alignment: 'center',
              dataField: 'unitOfMeasure',
              caption:   lang['UNIT_OF_MEASURE']
          },
          {
              alignment: 'center',
              dataType:  'date',
              dataField: 'lastActivity',
              format:    'MM/dd/yyyy',
              caption:   lang['DATE_LAST_ACTIVE']
          },
          {
              alignment: 'center',
              dataField: 'gtype',
              caption:   lang['TOOL_TYPE']
          },
          {
              alignment: 'center',
              dataField: 'stockRoom',
              caption:   lang['STOCK_ROOM']
          },
          {
              alignment: 'center',
              dataField: 'cost',
              caption:   lang['COST']
          },
          {
              alignment: 'center',
              dataField: 'extendedCost',
              caption:   lang['EXTENDED_COST']
          },
          {
              alignment: 'center',
              dataType:  'date',
              dataField: 'dateModified',
              format:    'MM/dd/yyyy HH:mm:ss',
              caption:   lang['DATE_REVISED']
          },
          {
              alignment: 'center',
              dataField: 'whoModified',
              caption:   lang['REVISED_BY']
          }
      ];
        return columns;
    }
}

