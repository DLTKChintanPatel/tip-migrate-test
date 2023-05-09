// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class QualitativeIndicatorListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                "allowEditing":         false,
                "alignment":            'center',
                "dataField":            'qicCode',
                "caption":              lang['QUALITATIVE_CODE']
            },
            {
                "allowEditing":         false,
                "alignment":            'center',
                "dataField":            'qicDesc',
                "caption":              lang['DESCRIPTION']
            },
            {
                "allowEditing":         false,
                "alignment":            'center',
                "dataField":            'businessUnit',
                "caption":              lang['BUSINESS_UNIT']
            },
            {
                "allowEditing":         false,
                "alignment":            'center',
                "dataField":            'dateRevised',
                "dataType":             'date',
                "caption":              lang['DATE_REVISED']
            },
            {
                "allowEditing":         false,
                "alignment":            'center',
                "dataField":            'revisedBy',
                "caption":              lang['REVISED_BY'],
            }
        ];
        return columns;
    }
}

