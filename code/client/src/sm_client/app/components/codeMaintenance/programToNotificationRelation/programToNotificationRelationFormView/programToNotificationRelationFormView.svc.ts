// LINT_TAG 6454670569EE9B104A8BF3748B9C70909C04F9514D4F7A073B82170773986958
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GtProgramToLoginRequestListDTO } from 'src/sm_client/app/common/dataservice/dto/gtProgramToLoginRequestListDTO.model';
import { GtProgramToLoginResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtProgramToLoginResponseDTO.model';

@Injectable({
    providedIn: 'root',
})
export class ProgramToNotificationRelationFormViewService {
    constructor(private angularDataService: AngularDataService) { }

    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'loginid',
                "caption":      lang['LOGIN_ID'],
                "allowEditing": true,
                "cellTemplate":     "loginIdViewTemplate",
                "editCellTemplate": "loginIdEditTemplate",
                "validationRules" : [
                    {
                        "type":    "required",
                        "message": lang["ENTER_VALID_LOGIN_ID"]
                    }
                ],
            },
            {
                "alignment":    'center',
                "dataField":    'firstname',
                "caption":      lang['FIRST_NAME'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'lastname',
                "caption":      lang['LAST_NAME'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang['ORIGINATING_BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    saveUpdateProgramToLoginRelList(params: GtProgramToLoginRequestListDTO) {
        return this.angularDataService.saveUpdateProgramToLoginRelList(params).pipe(map(response => response.body));
    }

    deleteGtProgramToLoginRel(params: GtProgramToLoginResponseDTO) {
        return this.angularDataService.deleteGtProgramToLoginRel(params).pipe(map(response => response.body));
    }
}