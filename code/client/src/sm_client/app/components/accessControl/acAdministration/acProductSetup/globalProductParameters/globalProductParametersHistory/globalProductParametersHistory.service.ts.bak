'use strict';
import {Injectable} from '@angular/core';
import {TipGridColumn} from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import {map} from "rxjs/operators";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})

export class GlobalProductParametersHistoryService {
    constructor(private angularDataService: AngularDataService) {
    }

    getGSetupHist() {
        return this.angularDataService.getGSetupHist().pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>) : Array<TipGridColumn>{
        let columns: Array<TipGridColumn> = [
            {
				"id":	'globalProductParametersHistoryGrid1',
                "alignment": 'center',
                "dataField": 'gsetupSn',
                "caption":   lang['REVISION']
            },
            {
				"id":	'globalProductParametersHistoryGrid2',
                "alignment": 'center',
                "dataField": 'revisionDate',
                "dataType":  'date',
                "caption":   lang['DATE_REVISED']
            },
            {
				"id":	'globalProductParametersHistoryGrid3',
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang['REVISED_BY']
            }
        ];
        return columns;
    }
}

