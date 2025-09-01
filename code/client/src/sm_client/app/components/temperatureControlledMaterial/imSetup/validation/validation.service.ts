'use strict';
import {Injectable} from '@angular/core';
import {TipGridColumn} from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class ValidationService {
    constructor() {
    }

    getExcludedLocationGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'validationGrid1',
                "alignment": 'center',
                "dataField": 'locateCode',
                "caption": lang['LOCATIONS'],
                "cellTemplate": "locationCodeViewTemplate",
                "editCellTemplate": "locationCodeEditTemplate"
            }
        ];
        return columns;
    }
}

