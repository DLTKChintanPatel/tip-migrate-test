'use strict';
import { Injectable } from '@angular/core';
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
  providedIn: 'root',
})

export class ContractToProgramRelationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
          {
				"id":	'contractToProgramRelationListGrid1',
            "alignment": 'center',
            "dataField": 'contract',
            "caption":   lang['CONTRACT']
          },
          {
				"id":	'contractToProgramRelationListGrid2',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT']
          }
        ]
        return columns;
    }
}

