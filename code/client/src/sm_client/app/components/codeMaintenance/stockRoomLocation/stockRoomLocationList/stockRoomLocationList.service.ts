// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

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
				"id":	'stockRoomLocationListGrid1',
              alignment: 'center',
              dataField: 'location',
              caption:   lang['STOCK_ROOM_LOCATION']
          },
          {
				"id":	'stockRoomLocationListGrid2',
              alignment: 'center',
              dataField: 'locationDesc',
              caption:   lang['DESCRIPTION']

          },
          {
				"id":	'stockRoomLocationListGrid3',
              alignment: 'center',
              dataField: 'stockRoom',
              caption:   lang['STOCK_ROOM']

          },
          {
				"id":	'stockRoomLocationListGrid4',
              alignment: 'center',
              dataField: 'gtype',
              caption:   lang['ASSET_TYPE']

          },
          {
				"id":	'stockRoomLocationListGrid5',
              alignment: 'center',
              dataField: 'primaryGtLocationContact',
              caption:   lang['PRIMARY_CONTACT']

          },
          {
				"id":	'stockRoomLocationListGrid6',
              alignment: 'center',
              dataField: 'secondaryGtLocationContact',
              caption:   lang['SECONDARY_CONTACT']

          },
          {
				"id":	'stockRoomLocationListGrid7',
              alignment: 'center',
              dataField: 'alternateGtLocationContact',
              caption:   lang['ALTERNATE_CONTACT']

          },
          {
				"id":	'stockRoomLocationListGrid8',
              alignment: 'center',
              dataField: 'revisedBy',
              caption:   lang['REVISED_BY']

          },
          {
				"id":	'stockRoomLocationListGrid9',
              alignment: 'center',
              dataType:  'date',
              caption:   lang['DATE_REVISED'],
              dataField: 'dateRevised',
              format:    'MM/dd/yyyy HH:mm:ss',
          },
          {
				"id":	'stockRoomLocationListGrid10',
              alignment: 'center',
              dataField: 'businessUnit',
              caption:   lang['BUSINESS_UNIT']
          },

      ];
        return columns;
    }
}

