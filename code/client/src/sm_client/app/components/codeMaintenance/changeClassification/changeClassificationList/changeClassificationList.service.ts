// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class ChangeClassificationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'changeClassificationListGrid1',
                "alignment": 'center',
                "dataField": 'changeClassification',
                "caption":   lang['CHANGE_CLASSIFICATION']
            },
            {
				"id":	'changeClassificationListGrid2',
                "alignment": 'center',
                "dataField": 'changeClassificationDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
				"id":	'changeClassificationListGrid3',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
            {
				"id":	'changeClassificationListGrid4',
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang['REVISED_BY']
            },
            {
				"id":	'changeClassificationListGrid5',
                "alignment": 'center',
                "dataType":  'date',
                "caption":   lang['DATE_REVISED'],
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
            }
        ];
        return columns;
    }
}

