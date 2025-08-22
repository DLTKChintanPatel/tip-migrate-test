// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class SampleAdjustListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'sampleAdjustListGrid1',
                "alignment":   'center',
                "dataField":   'sampleType',
                "caption":     lang['SAMPLING_TYPE'],
                "allowSearch": false
            },
            {
				"id":	'sampleAdjustListGrid2',
                "alignment":   'center',
                "dataField":   'autoLevel',
                "caption":     lang['AUTOMATIC_LEVEL'],
                "allowSearch": false
            },
            {
				"id":	'sampleAdjustListGrid3',
                "alignment":   'left',
                "dataField":   'autoLevelDesc',
                "caption":     lang['DESCRIPTION'],
                "allowSearch": false
            },
            {
				"id":	'sampleAdjustListGrid4',
                "alignment":   'center',
                "dataField":   'planCode',
                "caption":     lang['SAMPLE_METHOD'],
                "allowSearch": false
            },
            {
				"id":	'sampleAdjustListGrid5',
                "alignment":   'center',
                "dataField":   'inspectionLevel',
                "caption":     lang['INSPECTION_LEVEL'],
                "allowSearch": false
            },
            {
				"id":	'sampleAdjustListGrid6',
                "alignment":   'center',
                "dataField":   'aql',
                "caption":     lang['AQL'],
                "allowSearch": false
            },
            {
				"id":	'sampleAdjustListGrid7',
                "alignment":   'center',
                "dataField":   'autoLevelOrder',
                "caption":     lang['DISPLAY_ORDER'],
                "allowSearch": false
            },
            {
				"id":	'sampleAdjustListGrid8',
                "alignment":   'center',
                "dataField":   'percentQty',
                "caption":     lang['QUANTITY_OR_PERCENT'],
                "allowSearch": false
            }
        ]
        return columns;
    }
}

