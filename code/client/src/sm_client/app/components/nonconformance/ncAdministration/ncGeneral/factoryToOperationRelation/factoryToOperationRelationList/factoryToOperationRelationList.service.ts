// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class FactoryToOperationRelationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'factoryToOperationRelationListGrid1',
              "alignment": 'center',
              "dataField": 'factoryCode',
              "caption":   lang['FACTORY_CODE']
          },
          {
				"id":	'factoryToOperationRelationListGrid2',
              "alignment": 'center',
              "dataField": 'factoryDesc',
              "caption":   lang['DESCRIPTION']
          },
          {
				"id":	'factoryToOperationRelationListGrid3',
              "alignment": 'center',
              "dataField": 'businessUnit',
              "caption":   lang['BUSINESS_UNIT']
          }
      ];
        return columns;
    }
}

