// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class ProjectToNcrApprovalRelationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) : TipGridColumn[] {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'projectToNcrApprovalRelationListGrid1',
            "alignment": 'center',
            "dataField": 'project',
            "caption":   lang["PROJECT"]
        },
        {
				"id":	'projectToNcrApprovalRelationListGrid2',
            "alignment": 'center',
            "dataField": 'contract',
            "caption":   lang["CONTRACT"]
        },
        {
				"id":	'projectToNcrApprovalRelationListGrid3',
            "alignment": 'center',
            "dataField": 'priorityRating',
            "caption":   lang["PRIORITY_RATING"]
        },
        {
				"id":	'projectToNcrApprovalRelationListGrid4',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang["BUSINESS_UNIT"]
        }
        ]
        return columns;
    }
}

