// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import {Injectable} from '@angular/core';
import {TipGridColumn} from '../../../tipBasicComponents/grid/grid.types';
import {AngularDataService} from "../../../../common/dataservice/angularDataService.service";


@Injectable({
    providedIn: 'root',
})

export class ValidationService {
    constructor(private angularDataService: AngularDataService) {
    }

    getExcludedLocationGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'locateCode',
                "caption":   lang['LOCATIONS']
            }
        ];
        return columns;
    }
}

