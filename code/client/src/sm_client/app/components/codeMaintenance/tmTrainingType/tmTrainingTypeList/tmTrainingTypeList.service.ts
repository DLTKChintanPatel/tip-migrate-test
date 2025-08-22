// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class TmTrainingTypeListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
          {
				"id":	'tmTrainingTypeListGrid1',
            "alignment": 'center',
            "dataField": 'trainingType',
            "caption":   lang['TRAINING_TYPE']
        },
        {
				"id":	'tmTrainingTypeListGrid2',
            "alignment": 'center',
            "dataField": 'trainingTypeDesc',
            "caption":   lang['DESCRIPTION']
        },
        {
				"id":	'tmTrainingTypeListGrid3',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT']
        },
        {
				"id":	'tmTrainingTypeListGrid4',
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   lang['REVISED_BY']
        },
        {
				"id":	'tmTrainingTypeListGrid5',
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

