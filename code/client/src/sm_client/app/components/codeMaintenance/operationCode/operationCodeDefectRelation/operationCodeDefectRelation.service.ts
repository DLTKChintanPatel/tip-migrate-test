// LINT_TAG D925C68D7187CE7F90D75FE3C2F7F73DCEBF9D50F8114B7574C52522F7A433C4
'use strict';
import { Injectable } from '@angular/core';
// TODO: Fix hlog import - import $log from "hlog";
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { OperationSkillAndDefectRelationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/operationSkillAndDefectRelationRequestDTO.model';
import { SaveOperationCodeDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveOperationCodeDataRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class OperationCodeDefectRelationService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
    getOperationDefectRelationList(params : OperationSkillAndDefectRelationRequestDTO) {
        return this.angularDataService.getOperationDefectRelationList(params).pipe(map(response => response.body ));
    }

    saveOrUpdateOperationCodeData(params : SaveOperationCodeDataRequestDTO) {
        return this.angularDataService.saveOrUpdateOperationCodeData(params).pipe(map(response => response.body ));
    }

    getDefectRelationGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'operationCodeDefectRelationGrid1',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'gOperationDefect.defectCode',
                "caption":      lang["DEFECT_CODE"]
            },
            {
				"id":	'operationCodeDefectRelationGrid2',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'defectCodeDesc',
                "caption":      lang["DESCRIPTION"]
            },
            {
				"id":	'operationCodeDefectRelationGrid3',
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'gOperationDefect.businessUnit',
                "caption":      lang["BUSINESS_UNIT"]
            },
            {
				"id":	'operationCodeDefectRelationGrid4',
                "alignment":    'center',
                "dataField":    'gOperationDefect.origBusinessUnit',
                "allowEditing": false,
                "caption":      lang["ORIGINATING_BUSINESS_UNIT"]
            }

        ];
        return columns;
    }

}

