// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class StockroomListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'stockroomListGrid1',
              alignment: 'center',
              dataField: 'stockRoom',
              caption:   lang['STOCK_ROOM']
          },
          {
				"id":	'stockroomListGrid2',
              alignment: 'center',
              dataField: 'stockRoomDesc',
              caption:   lang['DESCRIPTION']
          },
          {
				"id":	'stockroomListGrid3',
              alignment: 'center',
              dataField: 'revisedBy',
              caption:   lang['REVISED_BY']
          },
          {
				"id":	'stockroomListGrid4',
              alignment: 'center',
              dataType:  'date',
              caption:   lang['DATE_REVISED'],
              dataField: 'dateRevised',
              format:    'MM/dd/yyyy HH:mm:ss',
          },
          {
				"id":	'stockroomListGrid5',
              alignment: 'center',
              dataField: 'businessUnit',
              caption:   lang['BUSINESS_UNIT']

          }
      ];
        return columns;
    }
}

