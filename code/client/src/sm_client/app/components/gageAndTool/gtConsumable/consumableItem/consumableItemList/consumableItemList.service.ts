// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../../tipBasicComponents/grid/grid.types';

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
              dataField: 'category',
              caption:   lang['CATEGORY_CODE']
          },
          {
              alignment: 'center',
              dataField: 'manufacturer',
              caption:   lang['MANUFACTURER']
          },
          {
              alignment: 'center',
              dataField: 'cost',
              caption:   lang['COST']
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

