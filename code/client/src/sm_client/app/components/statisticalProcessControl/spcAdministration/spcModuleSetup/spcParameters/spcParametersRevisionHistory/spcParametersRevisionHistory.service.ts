'use strict';
import {Injectable} from '@angular/core';
import {TipGridColumn} from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import {map} from "rxjs/operators";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {SpcSetupListRequestDTO} from "src/sm_client/app/common/dataservice/dto/spcSetupListRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class SpcParametersRevisionHistoryService {
    constructor(private angularDataService: AngularDataService) {
    }

    listSpcSetups(params: SpcSetupListRequestDTO) {
        return this.angularDataService.listSpcSetups(params).pipe(
            map(response => response.body)
        );
    }

    getGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'spcParametersRevisionHistoryGrid1',
                alignment: 'center',
                dataField: 'spcsetupSn',
                caption: lang['REVISION']
            },
            {
				"id":	'spcParametersRevisionHistoryGrid2',
                alignment: 'center',
                dataField: 'revisionDate',
                dataType: 'date',
                caption: lang['DATE_REVISED']
            },
            {
				"id":	'spcParametersRevisionHistoryGrid3',
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang['REVISED_BY']
            }
        ];
        return columns;
    }
}

