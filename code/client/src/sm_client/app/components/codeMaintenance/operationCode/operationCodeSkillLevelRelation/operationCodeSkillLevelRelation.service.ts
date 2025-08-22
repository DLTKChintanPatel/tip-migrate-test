// LINT_TAG A1A1FBE1D02979602C95F3CDB1F28062D09BBB866E7A9416FE7CC08C897F86F5
'use strict';

import { Injectable } from '@angular/core';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { OperationSkillAndDefectRelationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/operationSkillAndDefectRelationRequestDTO.model';
import { SaveOperationCodeDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveOperationCodeDataRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class OperationCodeSkillLevelRelationService {
    
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getOperationSkillRelationList(params : OperationSkillAndDefectRelationRequestDTO) {
        return this.angularDataService.getOperationSkillRelationList(params).pipe(map(response => response.body ));
    }

    saveOrUpdateOperationCodeData(params : SaveOperationCodeDataRequestDTO) {
        return this.angularDataService.saveOrUpdateOperationCodeData(params).pipe(map(response => response.body ));
    }

    getParentAndChildBuList(params : BaseRequestDTO) {
        return this.angularDataService.getParentAndChildBuList(params).pipe(map(response => response.body ));
    }

    getSkillRelationGridColumns ( lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'operationCodeSkillLevelRelationGrid1',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'gOperationToSkill.skillLevel',
                "caption":      lang["SKILL_LEVEL"]
            },
            {
				"id":	'operationCodeSkillLevelRelationGrid2',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'skillDesc',
                "caption":      lang["DESCRIPTION"]
            },
            {
				"id":	'operationCodeSkillLevelRelationGrid3',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'gOperationToSkill.businessUnit',
                "caption":      lang["BUSINESS_UNIT"]
            },
            {
				"id":	'operationCodeSkillLevelRelationGrid4',
                "alignment":    'center',
                "dataField":    'gOperationToSkill.origBusinessUnit',
                "caption":      lang["ORIGINATING_BUSINESS_UNIT"],
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}

