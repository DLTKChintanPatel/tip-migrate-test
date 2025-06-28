// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { BaseDTO } from 'src/sm_client/app/common/dataservice/dto/baseDTO.model';
import { ChTypeToProgramDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToProgramDeleteRequestDTO.model';
import { ChTypeToProgramListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToProgramListRequestDTO.model';
import { ChTypeToProgramListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToProgramListResponseDTO.model';
import { ChTypeToProgramSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToProgramSaveUpdateRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabService.interface';

@Injectable({
    providedIn: 'root',
})
export class ChTypeRelProgramCodeService implements RelationTabServiceInterface {
    constructor(public angularDataService: AngularDataService) {

    }

    getRelationRecordList(params: ChTypeToProgramListRequestDTO): Observable<ChTypeToProgramListResponseDTO> {
        return this.angularDataService.getChTypeToProgramList(params)
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params: ChTypeToProgramSaveUpdateRequestDTO): Observable<ChTypeToProgramListResponseDTO> {
        return this.angularDataService.saveUpdateChTypeToProgram(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params: ChTypeToProgramDeleteRequestDTO): Observable<BaseDTO> {
        return this.angularDataService.deleteChTypeToProgram(params)
            .pipe(map(response => response.body));
    }

    getGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'ChTypeRelProgramCodeGrid1',
                alignment: 'center',
                dataField: 'programCode',
                caption: lang['PROGRAM_CODE'],
                "cellTemplate": "programCodeViewTemplate",
                "editCellTemplate": "programCodeEditTemplate",
                "validationRules": [
                    {
                        "type": "required",
                        "message": lang['ENTER_VALID_PROGRAM_CODE']
                    },
                ]
            },
            {
				"id":	'ChTypeRelProgramCodeGrid2',
                alignment: 'center',
                dataField: 'description',
                caption: lang['DESCRIPTION'],
                allowEditing: false,
                cssClass: 'readonly'
            },
            {
				"id":	'ChTypeRelProgramCodeGrid3',
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang['ORIGINATING_BUSINESS_UNIT'],
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
				"id":	'ChTypeRelProgramCodeGrid4',
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang['BUSINESS_UNIT'],
                allowEditing: false,
                cssClass:     'readonly'
            }
        ];
        return columns;
    }
}
