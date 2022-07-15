// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../../../tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class RskEscalationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
              alignment: 'center',
              dataField: 'rsknumber',
              caption:   lang['RSK_NUMBER'],
          },
          {
              alignment: 'center',
              dataField: 'rskStatus',
              caption:   lang['STATUS'],
          },
          {
              alignment: 'center',
              dataField: 'nextEscDate',
              dataType:  'date',
              caption:   lang['DATE_NEXT_ESC_DUE'],
          },
          {
              alignment: 'center',
              dataField: 'lastEscLoginid',
              caption:   lang['LAST_ESC_ID'],
          },
          {
              alignment: 'center',
              dataField: 'whoModified',
              caption:   lang['REVISED_BY'],
          },
          {
              alignment: 'center',
              dataField: 'dateModified',
              dataType:  'date',
              caption:   lang['DATE_REVISED'],
          },
          {
              alignment: 'center',
              dataField: 'businessUnit',
              caption:   lang['BUSINESS_UNIT'],
          },
      ];
        return columns;
    }
}

