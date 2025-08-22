// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class AuditObjectiveCommentsListService {
  constructor() {
  }

  getListGridColumns(lang: Map<string, string>) {
    let columns: Array<TipGridColumn> = [
      {
				"id":	'auditObjectiveCommentsListGrid1',
        "alignment": 'center',
        "dataField": 'shortDesc',
        "caption": lang["DESCRIPTION"]
      },
      {
				"id":	'auditObjectiveCommentsListGrid2',
        "alignment": 'center',
        "dataField": 'whoModified',
        "caption": lang["REVISED_BY"]
      },
      {
				"id":	'auditObjectiveCommentsListGrid3',
        "alignment": 'center',
        "dataField": 'dateModified',
        "dataType": 'string',
        "format": 'MM/dd/yyyy hh:mm:ss a',
        "caption": lang["DATE_REVISED"]
      },
      {
				"id":	'auditObjectiveCommentsListGrid4',
        "alignment": 'center',
        "dataField": 'businessUnit',
        "caption": lang["BUSINESS_UNIT"]
      }
    ]
    return columns;
  }
}

