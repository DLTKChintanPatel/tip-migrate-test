// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class SampleAdjustListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
            {
                "alignment":   'center',
                "dataField":   'sampleType',
                "caption":     lang['SAMPLING_TYPE'],
                "allowSearch": false
            },
            {
                "alignment":   'center',
                "dataField":   'autoLevel',
                "caption":     lang['AUTOMATIC_LEVEL'],
                "allowSearch": false
            },
            {
                "alignment":   'left',
                "dataField":   'autoLevelDesc',
                "caption":     lang['DESCRIPTION'],
                "allowSearch": false
            },
            {
                "alignment":   'center',
                "dataField":   'planCode',
                "caption":     lang['SAMPLE_METHOD'],
                "allowSearch": false
            },
            {
                "alignment":   'center',
                "dataField":   'inspectionLevel',
                "caption":     lang['INSPECTION_LEVEL'],
                "allowSearch": false
            },
            {
                "alignment":   'center',
                "dataField":   'aql',
                "caption":     lang['AQL'],
                "allowSearch": false
            },
            {
                "alignment":   'center',
                "dataField":   'autoLevelOrder',
                "caption":     lang['DISPLAY_ORDER'],
                "allowSearch": false
            },
            {
                "alignment":   'center',
                "dataField":   'percentQty',
                "caption":     lang['QUANTITY_OR_PERCENT'],
                "allowSearch": false
            }
        ]
        return columns;
    }
}

