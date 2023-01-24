// LINT_TAG FADE41FEABE76380B0B24728D5B0A2CC17F3BC9CEACA828FE774CFF01CB179B9
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { CmTypeApprGroupRelUpdateSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTypeApprGroupRelUpdateSaveRequestDTO.model';
import { CmTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTypeRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class CmTypeRelApprovalGroupService {
    constructor (private angularDataService: AngularDataService) {}

    getCmTypeApprGroupRelList(params: CmTypeRequestDTO) {
        return this.angularDataService.getCmTypeApprGroupRelList(params).pipe(map(response => response.body));
    }

    updateSaveCmApprGroupRelRecord(params: CmTypeApprGroupRelUpdateSaveRequestDTO) {
        return this.angularDataService.updateSaveCmApprGroupRelRecord(params).pipe(map(response => response.body));
    }

    deleteCmTypeApprGroupRelRecord(params: CmTypeApprGroupRelUpdateSaveRequestDTO) {
        return this.angularDataService.deleteCmTypeApprGroupRelRecord(params).pipe(map(response => response.body));
    }

    getGridColumns(lang): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'groupId',
                "caption":   lang.APPROVAL_GROUP
            },
            {
                "alignment":     'center',
                "dataField":     'asmntOrder',
                "caption":       lang.ASSIGNMENT_ORDER,
                "dataType":      'number',
                "editorOptions": {
                    "min": 0,
                    "max": 999999999
                }
            },
            {
                "alignment":    'center',
                "dataField":    'groupDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'locateCode',
                "caption":   lang.LOCATION_CODE,
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "caption":      lang.DATE_REVISED,
                "dataType":     'datetime',
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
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