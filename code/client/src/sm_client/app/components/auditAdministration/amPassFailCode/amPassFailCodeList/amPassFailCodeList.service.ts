// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class AmPassFailCodeListService {
    constructor() {
    }

  getListGridColumns(lang: Map<string, string>) {
    let columns: Array<TipGridColumn> = [
      {
				"id":	'amPassFailCodeListGrid1',
        "alignment": 'center',
        "dataField": 'pfCode',
        "caption": lang["PASS_OR_FAIL_CODE"]
      },
      {
				"id":	'amPassFailCodeListGrid2',
        "alignment": 'center',
        "dataField": 'pfCodeDesc',
        "caption": lang["DESCRIPTION"]
      },
      {
				"id":	'amPassFailCodeListGrid3',
        "alignment": 'center',
        "dataField": 'pfCodeStatus',
        "caption": lang["STATUS"]
      },
      {
				"id":	'amPassFailCodeListGrid4',
        "alignment": 'center',
        "dataField": 'businessUnit',
        "caption": lang["BUSINESS_UNIT"]
      },
      {
				"id":	'amPassFailCodeListGrid5',
        "alignment": 'center',
        "dataField": 'revisedBy',
        "caption": lang["REVISED_BY"]
      },
      {
				"id":	'amPassFailCodeListGrid6',
        "alignment": 'center',
        "dataType": 'date',
        "dataField": 'dateRevised',
        "format": 'MM/dd/yyyy hh:mm:ss a',
        "caption": lang["DATE_REVISED"]
      }
    ]
    return columns;
  }
}

