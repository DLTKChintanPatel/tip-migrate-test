// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../../../common/dataservice/angularDataService.service';
import { BaseDTO } from '../../../../../../../common/dataservice/dto/baseDTO.model';
import { ChTypeToCauseCodeDeleteDTO } from '../../../../../../../common/dataservice/dto/chTypeToCauseCodeDeleteDTO.model';
import { ChTypeToCauseCodeListRequestDTO } from '../../../../../../../common/dataservice/dto/chTypeToCauseCodeListRequestDTO.model';
import { ChTypeToCauseCodeListResponseDTO } from '../../../../../../../common/dataservice/dto/chTypeToCauseCodeListResponseDTO.model';
import { ChTypeToCauseCodeSaveRequestDTO } from '../../../../../../../common/dataservice/dto/chTypeToCauseCodeSaveRequestDTO.model';
import { TipGridColumn } from '../../../../../../tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from '../../../../../../../interfaces/relationTabInterfaces/relationTabService.interface';

@Injectable({
    providedIn: 'root',
})
export class ChTypeRelCauseCodeService implements RelationTabServiceInterface {
    constructor(public angularDataService: AngularDataService) {

    }

    getRelationRecordList(params: ChTypeToCauseCodeListRequestDTO): Observable<ChTypeToCauseCodeListResponseDTO> {
        return this.angularDataService.getChTypeToCauseCodeList(params)
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params: ChTypeToCauseCodeSaveRequestDTO): Observable<ChTypeToCauseCodeListResponseDTO> {
        return this.angularDataService.saveUpdateChTypeToCauseCode(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params: ChTypeToCauseCodeDeleteDTO): Observable<BaseDTO> {
        return this.angularDataService.deleteChTypeToCauseCode(params)
            .pipe(map(response => response.body));
    }

    getGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'ChTypeRelCauseCodeGrid1',
                alignment: 'center',
                dataField: 'causeCode',
                caption: lang['CAUSE_CODE'],
                "cellTemplate": "causeCodeViewTemplate",
                "editCellTemplate": "causeCodeEditTemplate",
                "validationRules": [
                    {
                        "type": "required",
                        "message": lang['ENTER_VALID_CAUSE_CODE']
                    },
                ]
            },
            {
				"id":	'ChTypeRelCauseCodeGrid2',
                alignment: 'center',
                dataField: 'description',
                caption: lang['DESCRIPTION'],
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
				"id":	'ChTypeRelCauseCodeGrid3',
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang['ORIGINATING_BUSINESS_UNIT'],
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
				"id":	'ChTypeRelCauseCodeGrid4',
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang['BUSINESS_UNIT'],
                allowEditing: false,
                cssClass:     'readonly'
            }
        ]
        return columns;
    }
}
