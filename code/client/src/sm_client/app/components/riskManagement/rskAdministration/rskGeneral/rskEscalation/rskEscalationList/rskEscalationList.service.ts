// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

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
				"id":	'rskEscalationListGrid1',
              alignment: 'center',
              dataField: 'rsknumber',
              caption:   lang['RSK_NUMBER'],
          },
          {
				"id":	'rskEscalationListGrid2',
              alignment: 'center',
              dataField: 'rskStatus',
              caption:   lang['STATUS'],
          },
          {
				"id":	'rskEscalationListGrid3',
              alignment: 'center',
              dataField: 'nextEscDate',
              dataType:  'date',
              caption:   lang['DATE_NEXT_ESC_DUE'],
          },
          {
				"id":	'rskEscalationListGrid4',
              alignment: 'center',
              dataField: 'lastEscLoginid',
              caption:   lang['LAST_ESC_ID'],
          },
          {
				"id":	'rskEscalationListGrid5',
              alignment: 'center',
              dataField: 'whoModified',
              caption:   lang['REVISED_BY'],
          },
          {
				"id":	'rskEscalationListGrid6',
              alignment: 'center',
              dataField: 'dateModified',
              dataType:  'date',
              caption:   lang['DATE_REVISED'],
          },
          {
				"id":	'rskEscalationListGrid7',
              alignment: 'center',
              dataField: 'businessUnit',
              caption:   lang['BUSINESS_UNIT'],
          },
      ];
        return columns;
    }
}

