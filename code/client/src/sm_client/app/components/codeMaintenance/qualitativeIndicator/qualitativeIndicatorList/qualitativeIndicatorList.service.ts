// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class QualitativeIndicatorListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'qualitativeIndicatorListGrid1',
                "allowEditing":         false,
                "alignment":            'center',
                "dataField":            'qicCode',
                "caption":              lang['QUALITATIVE_INDICATOR']
            },
            {
				"id":	'qualitativeIndicatorListGrid2',
                "allowEditing":         false,
                "alignment":            'center',
                "dataField":            'qicDesc',
                "caption":              lang['DESCRIPTION']
            },
            {
				"id":	'qualitativeIndicatorListGrid3',
                "allowEditing":         false,
                "alignment":            'center',
                "dataField":            'businessUnit',
                "caption":              lang['BUSINESS_UNIT']
            },
            {
				"id":	'qualitativeIndicatorListGrid4',
                "allowEditing":         false,
                "alignment":            'center',
                "dataField":            'dateRevised',
                "dataType":             'date',
                "caption":              lang['DATE_REVISED']
            },
            {
				"id":	'qualitativeIndicatorListGrid5',
                "allowEditing":         false,
                "alignment":            'center',
                "dataField":            'revisedBy',
                "caption":              lang['REVISED_BY'],
            }
        ];
        return columns;
    }
}

