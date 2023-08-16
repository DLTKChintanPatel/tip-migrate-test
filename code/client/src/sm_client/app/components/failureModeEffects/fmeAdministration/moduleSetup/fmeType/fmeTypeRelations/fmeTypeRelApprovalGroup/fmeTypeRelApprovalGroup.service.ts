'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { FmeTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeTypeRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabService.interface';
import { FmeTypeApprGroupRelUpdateSaveRequestDTO } from './../../../../../../../common/dataservice/dto/fmeTypeApprGroupRelUpdateSaveRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class FmeTypeRelApprovalGroupService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {
    }

    getRelationRecordList(params: FmeTypeRequestDTO) {
        return this.angularDataService.getFmeTypeApprGroupRelList(params)
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params: FmeTypeApprGroupRelUpdateSaveRequestDTO) {
        return this.angularDataService.updateSaveFmeApprGroupRelRecord(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params: FmeTypeApprGroupRelUpdateSaveRequestDTO) {
        return this.angularDataService.deleteFmeTypeApprGroupRelRecord(params)
            .pipe(map(response => response.body));
    }

    getGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'fmeTypeRelApprovalGroupGrid1',
                alignment: 'center',
                dataField: 'groupId',
                dataType:  'string',
                caption:   lang['APPROVAL_GROUP'],
                cellTemplate:     'groupIdViewTemplate',
                editCellTemplate: 'groupIdEditTemplate',
                validationRules : [
                    {
                        type:    'required',
                        message: lang['ENTER_VALID_APPROVAL_GROUP']
                    }
                ]
            },
            {
				"id":	'fmeTypeRelApprovalGroupGrid2',
                alignment: 'center',
                dataField: 'asmntOrder',
                caption:   lang['ASSIGNMENT_ORDER'],
                dataType:  'number'
            },
            {
				"id":	'fmeTypeRelApprovalGroupGrid3',
                alignment:    'center',
                dataField:    'groupDesc',
                caption:      lang['DESCRIPTION'],
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
				"id":	'fmeTypeRelApprovalGroupGrid4',
                alignment:    'center',
                dataField:    'locateCode',
                caption:      lang['LOCATION_CODE'],
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
				"id":	'fmeTypeRelApprovalGroupGrid5',
                alignment:    'center',
                dataField:    'dateModified',
                caption:      lang['DATE_REVISED'],
                dataType:     'date',
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
				"id":	'fmeTypeRelApprovalGroupGrid6',
                alignment:    'center',
                dataField:    'whoModified',
                caption:      lang['REVISED_BY'],
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
				"id":	'fmeTypeRelApprovalGroupGrid7',
                alignment:    'center',
                dataField:    'origBusinessUnit',
                caption:      lang['ORIGINATING_BUSINESS_UNIT'],
                allowEditing: false,
                cssClass:     'readonly'
            },
            {
				"id":	'fmeTypeRelApprovalGroupGrid8',
                alignment:    'center',
                dataField:    'businessUnit',
                caption:      lang['BUSINESS_UNIT'],
                allowEditing: false,
                cssClass:     'readonly'
            }
        ];
        return columns;
    }
}
