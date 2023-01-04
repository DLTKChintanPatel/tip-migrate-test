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
            "alignment": 'center',
            "dataField": 'programCode',
            "caption":   lang['PROGRAM_CODE'],
        },
        {
            "alignment": 'center',
            "dataField": 'programDesc',
            "caption":   lang['DESCRIPTION'],
        },
        {
            "alignment": 'center',
            "dataField": 'dateRevised',
            "caption":   lang['DATE_REVISED'],
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT'],
        },
        ]
        return columns;
    }
}

