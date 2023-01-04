// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class StockRoomLocationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
              alignment: 'center',
              dataField: 'location',
              caption:   lang['STOCK_ROOM_LOCATION']
          },
          {
              alignment: 'center',
              dataField: 'locationDesc',
              caption:   lang['DESCRIPTION']

          },
          {
              alignment: 'center',
              dataField: 'stockRoom',
              caption:   lang['STOCK_ROOM']

          },
          {
              alignment: 'center',
              dataField: 'gtype',
              caption:   lang['ASSET_TYPE']

          },
          {
              alignment: 'center',
              dataField: 'primaryGtLocationContact',
              caption:   lang['PRIMARY_CONTACT']

          },
          {
              alignment: 'center',
              dataField: 'secondaryGtLocationContact',
              caption:   lang['SECONDARY_CONTACT']

          },
          {
              alignment: 'center',
              dataField: 'alternateGtLocationContact',
              caption:   lang['ALTERNATE_CONTACT']

          },
          {
              alignment: 'center',
              dataField: 'revisedBy',
              caption:   lang['REVISED_BY']

          },
          {
              alignment: 'center',
              dataType:  'date',
              caption:   lang['DATE_REVISED'],
              dataField: 'dateRevised',
              format:    'MM/dd/yyyy HH:mm:ss',
          },
          {
              alignment: 'center',
              dataField: 'businessUnit',
              caption:   lang['BUSINESS_UNIT']
          },

      ];
        return columns;
    }
}

