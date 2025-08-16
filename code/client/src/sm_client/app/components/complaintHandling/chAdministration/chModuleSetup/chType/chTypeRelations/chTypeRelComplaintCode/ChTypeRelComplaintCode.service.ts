// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../../../common/dataservice/angularDataService.service';
import { BaseDTO } from '../../../../../../../common/dataservice/dto/baseDTO.model';
import { ChTypeToComplaintDeleteRequestDTO } from '../../../../../../../common/dataservice/dto/chTypeToComplaintDeleteRequestDTO.model';
import { ChTypeToComplaintListRequestDTO } from '../../../../../../../common/dataservice/dto/chTypeToComplaintListRequestDTO.model';
import { ChTypeToComplaintListResponseDTO } from '../../../../../../../common/dataservice/dto/chTypeToComplaintListResponseDTO.model';
import { ChTypeToComplaintSaveUpdateRequestDTO } from '../../../../../../../common/dataservice/dto/chTypeToComplaintSaveUpdateRequestDTO.model';
import { TipGridColumn } from '../../../../../../tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from '../../../../../../../interfaces/relationTabInterfaces/relationTabService.interface';

@Injectable({
    providedIn: 'root',
})
export class ChTypeRelComplaintCodeService implements RelationTabServiceInterface {
    constructor(public angularDataService: AngularDataService) {

    }

    getRelationRecordList(params: ChTypeToComplaintListRequestDTO): Observable<ChTypeToComplaintListResponseDTO> {
        return this.angularDataService.getChTypeToComplaintCodeList(params)
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params: ChTypeToComplaintSaveUpdateRequestDTO): Observable<ChTypeToComplaintListResponseDTO> {
        return this.angularDataService.saveUpdateChTypeToComplaintCode(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params: ChTypeToComplaintDeleteRequestDTO): Observable<BaseDTO> {
        return this.angularDataService.deleteChTypeToComplaintCode(params)
            .pipe(map(response => response.body));
    }

    getGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'ChTypeRelComplaintCodeGrid1',
                alignment: 'center',
                dataField: 'complaintCode',
                caption: lang['COMPLAINT_CODE'],
                "cellTemplate": "complaintCodeViewTemplate",
                "editCellTemplate": "complaintCodeEditTemplate",
                "validationRules": [
                    {
                        "type": "required",
                        "message": lang['ENTER_VALID_COMPLAINT_CODE']
                    },
                ]
            },
            {
				"id":	'ChTypeRelComplaintCodeGrid2',
                alignment: 'center',
                dataField: 'description',
                caption: lang['DESCRIPTION'],
                allowEditing: false,
                cssClass: 'readonly'
            },
            {
				"id":	'ChTypeRelComplaintCodeGrid3',
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang['ORIGINATING_BUSINESS_UNIT'],
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
				"id":	'ChTypeRelComplaintCodeGrid4',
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
