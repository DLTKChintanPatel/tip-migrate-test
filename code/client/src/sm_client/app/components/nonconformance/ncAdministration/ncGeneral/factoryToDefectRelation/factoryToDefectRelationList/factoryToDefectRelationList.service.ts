'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class FactoryToDefectRelationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
          {
				"id":	'factoryToDefectRelationListGrid1',
            "alignment": 'center',
            "dataField": 'factoryCode',
            "caption":   lang['FACTORY_CODE']
          },
          {
				"id":	'factoryToDefectRelationListGrid2',
              "alignment": 'center',
              "dataField": 'factoryDesc',
              "caption":   lang['DESCRIPTION']
          },
          {
				"id":	'factoryToDefectRelationListGrid3',
              "alignment": 'center',
              "dataField": 'businessUnit',
              "caption":   lang['BUSINESS_UNIT']
          },
        ]
        return columns;
    }
}

