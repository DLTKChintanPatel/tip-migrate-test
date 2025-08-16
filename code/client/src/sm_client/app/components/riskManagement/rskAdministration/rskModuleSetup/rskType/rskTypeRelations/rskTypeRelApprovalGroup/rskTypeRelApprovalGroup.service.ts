'use strict';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../../../common/dataservice/angularDataService.service';
import { RelationTabServiceInterface } from '../../../../../../../interfaces/relationTabInterfaces/relationTabService.interface';
import { BaseDTO } from '../../../../../../../common/dataservice/dto/baseDTO.model';
import { RskTypeApprGroupRelListResponseDTO } from '../../../../../../../common/dataservice/dto/rskTypeApprGroupRelListResponseDTO.model';
import { RskTypeApprGroupRelUpdateSaveRequestDTO } from '../../../../../../../common/dataservice/dto/rskTypeApprGroupRelUpdateSaveRequestDTO.model';
import { RskTypeApprGroupRelUpdateSaveResponseDTO } from '../../../../../../../common/dataservice/dto/rskTypeApprGroupRelUpdateSaveResponseDTO.model';
import { RskTypeRequestDTO } from '../../../../../../../common/dataservice/dto/rskTypeRequestDTO.model';
import { TipGridColumn } from '../../../../../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class RskTypeRelApprovalGroupService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {
    }

    getRelationRecordList(params: RskTypeRequestDTO): Observable<RskTypeApprGroupRelListResponseDTO> {
        return this.angularDataService.getRskTypeApprGroupRelList(params).pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params: RskTypeApprGroupRelUpdateSaveRequestDTO): Observable<RskTypeApprGroupRelUpdateSaveResponseDTO> {
        return this.angularDataService.updateSaveRskApprGroupRelRecord(params).pipe(map(response => response.body));
    }

    deleteRelationRecord(params: RskTypeApprGroupRelUpdateSaveRequestDTO): Observable<BaseDTO> {
        return this.angularDataService.deleteRskTypeApprGroupRelRecord(params).pipe(map(response => response.body));
    }

    getGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'groupId',
                "caption":   lang['APPROVAL_GROUP'],
                "cellTemplate":     "groupIdViewTemplate",
                "editCellTemplate": "groupIdEditTemplate",
                "validationRules" : [
                    {
                        "type":    "required",
                        "message": lang['ENTER_VALID_LOGIN_ID']
                    }
                ],
            },
            {
                "alignment": 'center',
                "dataField": 'asmntOrder',
                "caption":   lang['ASSIGNMENT_ORDER'],
                "dataType":  'number'
            },
            {
                "alignment":    'center',
                "dataField":    'groupDesc',
                "caption":      lang['DESCRIPTION'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang['DATE_REVISED'],
                "dataType":     'date',
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang['ORIGINATING_BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}
