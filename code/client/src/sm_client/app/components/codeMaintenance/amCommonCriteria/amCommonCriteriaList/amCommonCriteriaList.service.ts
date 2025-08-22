// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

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
				"id":	'amCommonCriteriaListGrid1',
            "alignment": 'center',
            "dataField": 'critCode',
            "caption":   lang['COMMON_CRITERIA_CODE']
        },
        {
				"id":	'amCommonCriteriaListGrid2',
            "alignment": 'center',
            "dataField": 'critDesc',
            "caption":   lang['DESCRIPTION']
        },
        {
				"id":	'amCommonCriteriaListGrid3',
            "alignment": 'center',
            "dataField": 'critCodeOrder',
            "caption":   lang['DISPLAY_ORDER']
        },
        {
				"id":	'amCommonCriteriaListGrid4',
            "alignment": 'center',
            "dataField": 'skillLevel',
            "caption":   lang['SKILL_LEVEL']
        },
        {
				"id":	'amCommonCriteriaListGrid5',
            "alignment": 'center',
            "dataField": 'passFailRequired',
            "caption":   lang['PASS_OR_FAIL_REQUIRED']
        },
        {
				"id":	'amCommonCriteriaListGrid6',
            "alignment": 'center',
            "dataField": 'minScore',
            "caption":   lang['MINIMUM']
        },
        {
				"id":	'amCommonCriteriaListGrid7',
            "alignment": 'center',
            "dataField": 'maxScore',
            "caption":   lang['MAXIMUM']
        },
        {
				"id":	'amCommonCriteriaListGrid8',
            "alignment": 'center',
            "dataField": 'weight',
            "caption":   lang['WEIGHT']
        },
        {
				"id":	'amCommonCriteriaListGrid9',
            "alignment": 'center',
            "dataField": 'critRev',
            "caption":   lang['REVISION']
        },
        {
				"id":	'amCommonCriteriaListGrid10',
            "alignment": 'center',
            "dataField": 'critDate',
            "dataType":  'date',
            "caption":   lang['DATE_REVISED']
        },
        {
				"id":	'amCommonCriteriaListGrid11',
            "alignment": 'center',
            "dataField": 'whoModified',
            "caption":   lang['REVISED_BY']
        },
        {
				"id":	'amCommonCriteriaListGrid12',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT']
        }
        ]
        return columns;
    }
}

