// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class TmSkillClassificationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'tmSkillClassificationListGrid1',
            "alignment": 'center',
            "dataField": 'skillClass',
            "caption":   lang['SKILL_CLASSIFICATION']
        },
        {
				"id":	'tmSkillClassificationListGrid2',
            "alignment": 'center',
            "dataField": 'skillClassDesc',
            "caption":   lang['DESCRIPTION']
        },
        {
				"id":	'tmSkillClassificationListGrid3',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT']
        },
        {
				"id":	'tmSkillClassificationListGrid4',
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   lang['REVISED_BY']
        },
        {
				"id":	'tmSkillClassificationListGrid5',
            "alignment": 'center',
            "dataType":  'date',
            "dataField": 'dateRevised',
            "format":    'MM/dd/yyyy HH:mm:ss',
            "caption":   lang['DATE_REVISED']
        }
        ]
        return columns;
    }
}

