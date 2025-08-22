// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class ConsumableItemListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'consumableItemListGrid1',
              alignment: 'center',
              dataField: 'itemNumber',
              caption:   lang['CONSUMABLE_ITEM']
          },
          {
				"id":	'consumableItemListGrid2',
              alignment: 'center',
              dataField: 'itemDesc',
              caption:   lang['DESCRIPTION']
          },
          {
				"id":	'consumableItemListGrid3',
              alignment: 'center',
              dataField: 'category',
              caption:   lang['CATEGORY_CODE']
          },
          {
				"id":	'consumableItemListGrid4',
              alignment: 'center',
              dataField: 'manufacturer',
              caption:   lang['MANUFACTURER']
          },
          {
				"id":	'consumableItemListGrid5',
              alignment: 'center',
              dataField: 'cost',
              caption:   lang['COST']
          },
          {
				"id":	'consumableItemListGrid6',
              alignment: 'center',
              dataType:  'date',
              dataField: 'dateModified',
              format:    'MM/dd/yyyy HH:mm:ss',
              caption:   lang['DATE_REVISED']
          },
          {
				"id":	'consumableItemListGrid7',
              alignment: 'center',
              dataField: 'whoModified',
              caption:   lang['REVISED_BY']
          }
      ];
        return columns;
    }
}

