// LINT_TAG 26D1DE6D1B0F7B98161E9F42C972A161D88072B3FCA2792DE27183AAF0750E71
'use strict';
import { Injectable } from '@angular/core';
// TODO: Fix hlog import - import $log from "hlog";
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
@Injectable({
    providedIn: 'root',
})
export class AcSecurityGroupLoginIdService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns ( lang : Map<string, string>, userData) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'acSecurityGroupLoginIdGrid1',
                "alignment":    'center',
                "dataField":    'loginId',
                "caption":      lang["LOGIN_ID"],
                "allowEditing": false,
            },
            {
				"id":	'acSecurityGroupLoginIdGrid2',
                "alignment":    'center',
                "dataField":    'departNum',
                "caption":      lang["DEPARTMENT_NUMBER"],
                "allowEditing": false,
            },
            {
				"id":	'acSecurityGroupLoginIdGrid3',
                "alignment":    'center',
                "dataField":    'firstName',
                "caption":      lang["FIRST_NAME"],
                "allowEditing": false,
            },
            {
				"id":	'acSecurityGroupLoginIdGrid4',
                "alignment":    'center',
                "dataField":    'lastName',
                "caption":      lang["LAST_NAME"],
                "allowEditing": false,
            },
            {
				"id":	'acSecurityGroupLoginIdGrid5',
                "alignment":    'center',
                "dataField":    'supervisor',
                "caption":      lang["SUPERVISOR"],
                "allowEditing": false,
            },
            {
				"id":	'acSecurityGroupLoginIdGrid6',
                "alignment":    'center',
                "dataField":    'inspStampId',
                "caption":      lang["INSPECTION_STAMP"],
                "allowEditing": false,
            },
        ];
        return columns;
    }
}
