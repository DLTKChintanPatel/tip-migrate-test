// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { BaseDTO } from 'src/sm_client/app/common/dataservice/dto/baseDTO.model';
import { ChTypeToApprovalGroupDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToApprovalGroupDeleteRequestDTO.model';
import { ChTypeToApprovalGroupListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToApprovalGroupListRequestDTO.model';
import { ChTypeToApprovalGroupListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToApprovalGroupListResponseDTO.model';
import { ChTypeToApprovalGroupSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToApprovalGroupSaveUpdateRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabService.interface';

@Injectable({
    providedIn: 'root',
})
export class ChTypeRelApprovalGroupService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {

    }

    getRelationRecordList(params: ChTypeToApprovalGroupListRequestDTO): Observable<ChTypeToApprovalGroupListResponseDTO> {
        return this.angularDataService.getChTypeToApprovalGroupList(params)
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params: ChTypeToApprovalGroupSaveUpdateRequestDTO): Observable<ChTypeToApprovalGroupListResponseDTO> {
        return this.angularDataService.saveUpdateChTypeToApprovalGroup(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params: ChTypeToApprovalGroupDeleteRequestDTO): Observable<BaseDTO> {
        return this.angularDataService.deleteChTypeToApprovalGroup(params)
            .pipe(map(response => response.body));
    }

    getGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'ChTypeRelApprovalGroupGrid1',
                alignment: 'center',
                dataField: 'groupId',
                caption: lang['APPROVAL_GROUP'],
                "cellTemplate": "approvalGroupViewTemplate",
                "editCellTemplate": "approvalGroupEditTemplate",
                "validationRules": [
                    {
                        "type": "required",
                        "message": lang['ENTER_VALID_APPROVAL_GROUP']
                    },
                ]
            },
            {
				"id":	'ChTypeRelApprovalGroupGrid2',
                alignment: 'center',
                dataField: 'asmntOrder',
                caption: lang['ASSIGNMENT_ORDER'],
                dataType: 'number',
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
				"id":	'ChTypeRelApprovalGroupGrid3',
                alignment: 'center',
                dataField: 'description',
                caption: lang['DESCRIPTION'],
                allowEditing: false,
                cssClass: 'readonly'
            },
            {
				"id":	'ChTypeRelApprovalGroupGrid4',
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang['ORIGINATING_BUSINESS_UNIT'],
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
				"id":	'ChTypeRelApprovalGroupGrid5',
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
