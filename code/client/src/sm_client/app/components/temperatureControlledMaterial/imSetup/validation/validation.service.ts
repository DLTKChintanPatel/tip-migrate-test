// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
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

