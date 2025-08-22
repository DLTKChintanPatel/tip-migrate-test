// LINT_TAG 7E6DB0DF6C33620BE7E93F6006C571B879E1DF0163201099BF5CD68D537CB861
'use strict';
import { Injectable } from '@angular/core';
// TODO: Fix hlog import - import $log from "hlog";
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class AcSecurityGroupListService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
    getSecurityGroupListGridColumns(lang : Map<string, string>) {
        let columns: Array<TipGridColumn>  = [
            {
				"id":	'acSecurityGroupListGrid1',
                "alignment": 'center',
                "dataField": 'securityGroup',
                "caption":   lang["SECURITY_GROUP"]
            },
            {
				"id":	'acSecurityGroupListGrid2',
                "alignment": 'center',
                "dataField": 'securityDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
				"id":	'acSecurityGroupListGrid3',
                "alignment": 'center',
                "dataField": 'itarAllowFindPartForm',
                "caption":   lang["ALLOW_SECURITY_GROUP_TO_USE_THE_FIND_PART_NUMBER_FUNCTION"]
            },
            {
				"id":	'acSecurityGroupListGrid4',
                "alignment": 'center',
                "dataField": 'itarAllowFindProcessForm',
                "caption":   lang["ALLOW_SECURITY_GROUP_TO_USE_THE_FIND_PROCESS_CODE_FUNCTION"]
            },
            {
				"id":	'acSecurityGroupListGrid5',
                "alignment": 'center',
                "dataField": 'denyAppAccess',
                "caption":   lang["DO_NOT_ALLOW_APP_ACCESS"]
            },
            {
				"id":	'acSecurityGroupListGrid6',
                "alignment": 'center',
                "dataField": 'licForViewOnlyAccess',
                "caption":   lang["LICENSED_FOR_VIEW_ONLY_ACCESS"]
            },
            {
				"id":	'acSecurityGroupListGrid7',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "cellTemplate": 'downloadModuleTypeSettingsTemplate',
                "caption":   lang["BUSINESS_UNIT"]
            }
        ];
        return columns;
    }
}
