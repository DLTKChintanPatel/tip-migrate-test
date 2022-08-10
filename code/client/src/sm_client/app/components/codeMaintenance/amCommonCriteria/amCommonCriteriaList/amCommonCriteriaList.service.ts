// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class AmCommonCriteriaListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
            "alignment": 'center',
            "dataField": 'critCode',
            "caption":   lang['COMMON_CRITERIA_CODE']
        },
        {
            "alignment": 'center',
            "dataField": 'critDesc',
            "caption":   lang['DESCRIPTION']
        },
        {
            "alignment": 'center',
            "dataField": 'critCodeOrder',
            "caption":   lang['DISPLAY_ORDER']
        },
        {
            "alignment": 'center',
            "dataField": 'skillLevel',
            "caption":   lang['SKILL_LEVEL']
        },
        {
            "alignment": 'center',
            "dataField": 'passFailRequired',
            "caption":   lang['PASS_OR_FAIL_REQUIRED']
        },
        {
            "alignment": 'center',
            "dataField": 'minScore',
            "caption":   lang['MINIMUM']
        },
        {
            "alignment": 'center',
            "dataField": 'maxScore',
            "caption":   lang['MAXIMUM']
        },
        {
            "alignment": 'center',
            "dataField": 'weight',
            "caption":   lang['WEIGHT']
        },
        {
            "alignment": 'center',
            "dataField": 'critRev',
            "caption":   lang['REVISION']
        },
        {
            "alignment": 'center',
            "dataField": 'critDate',
            "dataType":  'date',
            "caption":   lang['DATE_REVISED']
        },
        {
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang['REVISED_BY']
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT']
        }
        ]
        return columns;
    }
}

