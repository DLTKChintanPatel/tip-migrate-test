'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class ProcessToCommonRelationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
        let columns : Array<TipGridColumn> = [
          {
				"id":	'processToCommonRelationListGrid1',
            "alignment": 'center',
            "dataField": 'processCode',
            "caption":   lang['PROCESS']
          },
          {
				"id":	'processToCommonRelationListGrid2',
              "alignment": 'center',
              "dataField": 'processDesc',
              "caption":   lang['DESCRIPTION']
          },
          {
				"id":	'processToCommonRelationListGrid3',
              "alignment": 'center',
              "dataField": 'businessUnit',
              "caption":   lang['BUSINESS_UNIT']
          }
        ]
        return columns;
    }
}

