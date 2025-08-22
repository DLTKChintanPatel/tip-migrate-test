'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class IndustrialSecurityClassificationListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'industrialSecurityClassificationListGrid1',
                "alignment": 'center',
                "dataField": 'industrialSecClass',
                "caption":   lang['INDUSTRIAL_SECURITY_CLASSIFICATION']
            },
            {
				"id":	'industrialSecurityClassificationListGrid2',
                "alignment": 'center',
                "dataField": 'industrialSecClassDesc',
                "caption":   lang['DESCRIPTION']

            },
            {
				"id":	'industrialSecurityClassificationListGrid3',
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang['REVISED_BY']

            },
            {
				"id":	'industrialSecurityClassificationListGrid4',
                "alignment": 'center',
                "dataType":  'date',
                "caption":   lang['DATE_REVISED'],
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
            },
            {
				"id":	'industrialSecurityClassificationListGrid5',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
        ]
        return columns;
    }
}

