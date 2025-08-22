// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { BusinessUnitOnlyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/businessUnitOnlyRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { RISetupVersionRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rISetupVersionRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
  
export class RevisionHistoryService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'revisionHistoryGrid1',
                alignment: 'center',
                dataField: 'risetupSn',
                caption: lang["REVISION"]
            },
            {
				"id":	'revisionHistoryGrid2',
                alignment: 'center',
                dataField: 'revisionDate',
                dataType : 'date',
                caption: lang["DATE_REVISED"]
            },
            {
				"id":	'revisionHistoryGrid3',
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang["REVISED_BY"]
            }
        ]
        return columns;
    }
}

