// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class RiSkipLotGeneralListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
          {
				"id":	'riSkipLotGeneralListGrid1',
            alignment: 'center',
            dataField: 'partGroup',
          caption: lang['PART_GROUP']
        },
        {
				"id":	'riSkipLotGeneralListGrid2',
            alignment: 'center',
            dataField: 'skipFrequency',
            caption: lang['SKIP_FREQUENCY']
        },
        {
				"id":	'riSkipLotGeneralListGrid3',
            alignment: 'center',
            dataField: 'overrideDays',
            caption: lang['OVERRIDE_DAYS']
        },
        {
				"id":	'riSkipLotGeneralListGrid4',
            alignment: 'center',
            dataField: 'qualLotsReq',
            caption: lang['QUALIFYING_LOTS_REQUESTED']
        },
        {
				"id":	'riSkipLotGeneralListGrid5',
            alignment: 'center',
            dataField: 'businessUnit',
            caption: lang['BUSINESS_UNIT']
        }
        ]
        return columns;
    }
}

