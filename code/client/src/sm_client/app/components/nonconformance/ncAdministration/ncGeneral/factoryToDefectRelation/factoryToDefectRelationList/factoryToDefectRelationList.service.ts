'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../../../tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class FactoryToDefectRelationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
          {
            "alignment": 'center',
            "dataField": 'factoryCode',
            "caption":   lang['FACTORY_CODE']
          },
          {
              "alignment": 'center',
              "dataField": 'factoryDesc',
              "caption":   lang['DESCRIPTION']
          },
          {
              "alignment": 'center',
              "dataField": 'businessUnit',
              "caption":   lang['BUSINESS_UNIT']
          },
        ]
        return columns;
    }
}

