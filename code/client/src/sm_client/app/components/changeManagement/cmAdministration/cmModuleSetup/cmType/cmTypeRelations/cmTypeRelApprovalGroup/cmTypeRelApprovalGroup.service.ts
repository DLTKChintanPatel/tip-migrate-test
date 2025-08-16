// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../../../common/dataservice/angularDataService.service';
import { CmTypeApprGroupRelUpdateSaveRequestDTO } from '../../../../../../../common/dataservice/dto/cmTypeApprGroupRelUpdateSaveRequestDTO.model';
import { CmTypeRequestDTO } from '../../../../../../../common/dataservice/dto/cmTypeRequestDTO.model';
import { TipGridColumn } from '../../../../../../tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from '../../../../../../../interfaces/relationTabInterfaces/relationTabService.interface';

@Injectable({
    providedIn: 'root',
})
export class CmTypeRelApprovalGroupService implements RelationTabServiceInterface {
    constructor(public angularDataService: AngularDataService) { }

    getRelationRecordList(params: CmTypeRequestDTO) {
        return this.angularDataService.getCmTypeApprGroupRelList(params).pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params: CmTypeApprGroupRelUpdateSaveRequestDTO) {
        return this.angularDataService.updateSaveCmApprGroupRelRecord(params).pipe(map(response => response.body));
    }

    deleteRelationRecord(params: CmTypeApprGroupRelUpdateSaveRequestDTO) {
        return this.angularDataService.deleteCmTypeApprGroupRelRecord(params).pipe(map(response => response.body));
    }

    getGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":        'center',
                "dataField":        'groupId',
                "caption":          lang['APPROVAL_GROUP'],
                "cellTemplate":     "groupIdViewTemplate",
                "editCellTemplate": "groupIdEditTemplate",
                "validationRules" : [
                    {
                        "type":    "required",
                        "message": lang['ENTER_VALID_APPROVAL_GROUP']
                    }
                ],
            },
            {
                "alignment":     'center',
                "dataField":     'asmntOrder',
                "caption":       lang['ASSIGNMENT_ORDER'],
                "dataType":      'number',
                "editorOptions": {
                    "min": 0,
                    "max": 999999999
                }
            },
            {
                "alignment":    'center',
                "dataField":    'groupDesc',
                "caption":      lang['DESCRIPTION'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":        'center',
                "dataField":        'locateCode',
                "caption":          lang['LOCATION_CODE'],
                "cellTemplate":     "locateCodeViewTemplate",
                "editCellTemplate": "locateCodeEditTemplate",
                "validationRules" : [
                    {
                        "type":    "required",
                        "message": lang['ENTER_VALID_LOCATION_CODE']
                    }
                ],
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang['DATE_REVISED'],
                "dataType":     'datetime',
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
