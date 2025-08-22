// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class ActionListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
          {
				"id":	'actionListGrid1',
              "alignment": 'center',
              "dataField": 'actionCode',
              "caption":   lang["ACTION_CODE"]
          },
          {
				"id":	'actionListGrid2',
              "alignment": 'center',
              "dataField": 'actionCodeDesc',
              "caption":   lang["DESCRIPTION"]
          },
          {
				"id":	'actionListGrid3',
              "alignment":          'center',
              "dataField":          'isReplacementAction',
              "caption":            lang["REPLACEMENT_ACTION"],
              "dataType":           'boolean',
              "calculateCellValue": (data) => data.isReplacementAction === 'T'
          },
          {
				"id":	'actionListGrid4',
              "alignment": 'center',
              "dataField": 'businessUnit',
              "caption":   lang["BUSINESS_UNIT"]
          },
          {
				"id":	'actionListGrid5',
              "alignment": 'center',
              "dataField": 'revisedBy',
              "caption":   lang["REVISED_BY"]
          },
          {
				"id":	'actionListGrid6',
              "alignment": 'center',
              "dataType":  'date',
              "dataField": 'dateRevised',
              "format":    'MM/dd/yyyy HH:mm:ss',
              "caption":   lang["DATE_REVISED"]
          }
        ]
        return columns;
    }
}

