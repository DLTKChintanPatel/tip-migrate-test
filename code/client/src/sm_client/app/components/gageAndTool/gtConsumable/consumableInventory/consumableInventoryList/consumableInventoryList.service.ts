// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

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
				"id":	'consumableInventoryListGrid1',
              alignment: 'center',
              dataField: 'itemNumber',
              caption:   lang['CONSUMABLE_ITEM']
          },
          {
				"id":	'consumableInventoryListGrid2',
              alignment: 'center',
              dataField: 'itemDesc',
              caption:   lang['DESCRIPTION']
          },
          {
				"id":	'consumableInventoryListGrid3',
              alignment: 'center',
              dataField: 'location',
              caption:   lang['STOCK_ROOM_LOCATION']
          },
          {
				"id":	'consumableInventoryListGrid4',
              alignment: 'center',
              dataField: 'reorder',
              caption:   lang['REORDER_POINT']
          },
          {
				"id":	'consumableInventoryListGrid5',
              alignment: 'center',
              dataField: 'reorderQty',
              caption:   lang['REORDER_QUANTITY']
          },
          {
				"id":	'consumableInventoryListGrid6',
              alignment: 'center',
              dataField: 'qtyOnHand',
              caption:   lang['QUANTITY_ON_HAND']
          },
          {
				"id":	'consumableInventoryListGrid7',
              alignment: 'center',
              dataField: 'unitOfMeasure',
              caption:   lang['UNIT_OF_MEASURE']
          },
          {
				"id":	'consumableInventoryListGrid8',
              alignment: 'center',
              dataType:  'date',
              dataField: 'lastActivity',
              format:    'MM/dd/yyyy',
              caption:   lang['DATE_LAST_ACTIVE']
          },
          {
				"id":	'consumableInventoryListGrid9',
              alignment: 'center',
              dataField: 'gtype',
              caption:   lang['TOOL_TYPE']
          },
          {
				"id":	'consumableInventoryListGrid10',
              alignment: 'center',
              dataField: 'stockRoom',
              caption:   lang['STOCK_ROOM']
          },
          {
				"id":	'consumableInventoryListGrid11',
              alignment: 'center',
              dataField: 'cost',
              caption:   lang['COST']
          },
          {
				"id":	'consumableInventoryListGrid12',
              alignment: 'center',
              dataField: 'extendedCost',
              caption:   lang['EXTENDED_COST']
          },
          {
				"id":	'consumableInventoryListGrid13',
              alignment: 'center',
              dataType:  'date',
              dataField: 'dateModified',
              format:    'MM/dd/yyyy HH:mm:ss',
              caption:   lang['DATE_REVISED']
          },
          {
				"id":	'consumableInventoryListGrid14',
              alignment: 'center',
              dataField: 'whoModified',
              caption:   lang['REVISED_BY']
          }
      ];
        return columns;
    }
}

