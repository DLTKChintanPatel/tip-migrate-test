'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class ProgramToPlanApprovalRelationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
          {
				"id":	'programToPlanApprovalRelationListGrid1',
            "alignment": 'center',
            "dataField": 'programCode',
            "caption":   lang['PROGRAM_CODE'],
        },
        {
				"id":	'programToPlanApprovalRelationListGrid2',
            "alignment": 'center',
            "dataField": 'programDesc',
            "caption":   lang['DESCRIPTION'],
        },
        {
				"id":	'programToPlanApprovalRelationListGrid3',
            "alignment": 'center',
            "dataField": 'dateRevised',
            "caption":   lang['DATE_REVISED'],
        },
        {
				"id":	'programToPlanApprovalRelationListGrid4',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT'],
        },
        ]
        return columns;
    }
}

