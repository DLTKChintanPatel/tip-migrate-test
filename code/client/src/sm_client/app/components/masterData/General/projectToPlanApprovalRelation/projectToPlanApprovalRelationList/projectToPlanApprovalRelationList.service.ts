// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
  providedIn: 'root',
})

export class ProjectToPlanApprovalRelationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'projectToPlanApprovalRelationListGrid1',
            "alignment": 'center',
            "dataField": 'project',
            "caption":   lang['PROJECT'],
          },
          {
				"id":	'projectToPlanApprovalRelationListGrid2',
            "alignment": 'center',
            "dataField": 'contract',
            "caption":   lang['CONTRACT'],
          },
          {
				"id":	'projectToPlanApprovalRelationListGrid3',
            "alignment": 'center',
            "dataField": 'priorityRating',
            "caption":   lang['PRIORITY_RATING']
          },
          {
				"id":	'projectToPlanApprovalRelationListGrid4',
            "alignment": 'center',
            "dataField": 'dateRevised',
            "caption":   lang['DATE_REVISED'],
          },
          {
				"id":	'projectToPlanApprovalRelationListGrid5',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT'],
          }
        ]
        return columns;
    }
}

