'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../../../../tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from '../../../../../../../interfaces/relationTabInterfaces/relationTabService.interface';

@Injectable({
    providedIn: 'root',
})

export class CaTypeRelApprovalGroupService implements RelationTabServiceInterface{
    constructor(private angularDataService: AngularDataService) {
    }

    getRelationRecordList(params) {
        return this.angularDataService.getCaTypeApprGroupRelList(params)
        .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params) {
        return this.angularDataService.updateSaveCaApprGroupRelRecord(params)
        .pipe(map(response => response.body));
    }

    deleteRelationRecord(params) {
        return this.angularDataService.deleteCaTypeApprGroupRelRecord(params)
        .pipe(map(response => response.body));
    }

    getGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'caTypeRelApprovalGroupGrid1',
                "alignment": 'center',
                "dataField": 'groupId',
                "caption": lang.APPROVAL_GROUP,
                "cellTemplate": "groupIdViewTemplate",
                "editCellTemplate": "groupIdEditTemplate"
            },
            {
				"id":	'caTypeRelApprovalGroupGrid2',
                "alignment": 'center',
                "dataField": 'asmntOrder',
                "caption": lang.ASSIGNMENT_ORDER,
                "dataType": 'number'
            },
            {
				"id":	'caTypeRelApprovalGroupGrid3',
                "alignment": 'center',
                "dataField": 'groupDesc',
                "caption": lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass": 'readonly'
            },
            {
				"id":	'caTypeRelApprovalGroupGrid4',
                "alignment": 'center',
                "dataField": 'locateCode',
                "caption": lang.LOCATION_CODE,
                "allowEditing": false,
                "cssClass": 'readonly',
                "cellTemplate": "locateCodeViewTemplate",
                "editCellTemplate": "locateCodeEditTemplate"
            },
            {
				"id":	'caTypeRelApprovalGroupGrid5',
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption": lang.DATE_REVISED,
                "dataType":    'date',
                "allowEditing": false,
                "cssClass": 'readonly'
            },
            {
				"id":	'caTypeRelApprovalGroupGrid6',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption": lang.REVISED_BY,
                "allowEditing": false,
                "cssClass": 'readonly'
            },
            {
				"id":	'caTypeRelApprovalGroupGrid7',
                "alignment": 'center',
                "dataField": 'origBusinessUnit',
                "caption": lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass": 'readonly'
            },
            {
				"id":	'caTypeRelApprovalGroupGrid8',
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
