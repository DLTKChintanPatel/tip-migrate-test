// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class TmTrainingMethodListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'tmTrainingMethodListGrid1',
            "alignment": 'center',
            "dataField": 'trainingMethod',
            "caption":   lang['TRAINING_METHOD']
        },
        {
				"id":	'tmTrainingMethodListGrid2',
            "alignment": 'center',
            "dataField": 'trainingMethodDesc',
            "caption":   lang['DESCRIPTION']
        },
        {
				"id":	'tmTrainingMethodListGrid3',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT']
        },
        {
				"id":	'tmTrainingMethodListGrid4',
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   lang['REVISED_BY']
        },
        {
				"id":	'tmTrainingMethodListGrid5',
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

