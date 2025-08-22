// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class CapabilityCodeListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> =[
            {
				"id":	'capabilityCodeListGrid1',
                "allowEditing":     false,
                "alignment":        'center',
                "dataField":        'statusCode',
                "caption":          lang['CAPABILITY_CODE']
            },
            {
				"id":	'capabilityCodeListGrid2',
                "allowEditing":     false,
                "alignment":        'center',
                "dataField":        'statusDesc',
                "caption":          lang['DESCRIPTION']
            },
            {
				"id":	'capabilityCodeListGrid3',
                "allowEditing":     false,
                "alignment":        'center',
                "dataField":        'businessUnit',
                "caption":          lang['BUSINESS_UNIT']
            },
            {
				"id":	'capabilityCodeListGrid4',
                "allowEditing":     false,
                "alignment":        'center',
                "dataField":        'dateRevised',
                "caption":          lang['DATE_REVISED'],
                "dataType":         'date'
            },
            {
				"id":	'capabilityCodeListGrid5',
                "allowEditing":     false,
                "alignment":        'center',
                "dataField":        'revisedBy',
                "caption":          lang['REVISED_BY'],
            },
        ];
        return columns;
    }
}

