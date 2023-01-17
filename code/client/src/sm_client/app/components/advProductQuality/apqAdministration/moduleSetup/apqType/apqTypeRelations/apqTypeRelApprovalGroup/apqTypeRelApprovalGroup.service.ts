// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabService.interface';

@Injectable({
    providedIn: 'root',
})
export class ApqTypeRelApprovalGroupService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {
    }

    getRelationRecordList(params) {
        return this.angularDataService.getApqTypeApprGroupRelList(params)
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params) {
        return this.angularDataService.updateSaveApqApprGroupRelRecord(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params) {
        return this.angularDataService.deleteApqTypeApprGroupRelRecord(params)
            .pipe(map(response => response.body));
    }

    getGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'groupId',
                "caption": lang.APPROVAL_GROUP,
                "cellTemplate": "groupIdViewTemplate",
                "editCellTemplate": "groupIdEditTemplate",
                "validationRules": [
                    {
                        "type": "required",
                        "message": lang.ENTER_VALID_LOGIN_ID
                    },
                ]
            },
            {
                "alignment": 'center',
                "dataField": 'asmntOrder',
                "caption": lang.ASSIGNMENT_ORDER,
                "dataType": 'number'
            },
            {
                "alignment": 'center',
                "dataField": 'groupDesc',
                "caption": lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass": 'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'locateCode',
                "caption": lang.LOCATION_CODE,
                "allowEditing": false,
                "cssClass": 'readonly',
                "cellTemplate": "locateCodeViewTemplate",
                "editCellTemplate": "locateCodeEditTemplate",
                "validationRules": [
                    {
                        "type": "required",
                        "message": lang.ENTER_VALID_LOCATION_CODE
                    },
                ]
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption": lang.DATE_REVISED,
                "dataType":    'date',
                "allowEditing": false,
                "cssClass": 'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption": lang.REVISED_BY,
                "allowEditing": false,
                "cssClass": 'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'origBusinessUnit',
                "caption": lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass": 'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}
