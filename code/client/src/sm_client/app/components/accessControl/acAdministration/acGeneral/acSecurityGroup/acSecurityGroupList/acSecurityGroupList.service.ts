// LINT_TAG 7E6DB0DF6C33620BE7E93F6006C571B879E1DF0163201099BF5CD68D537CB861
'use strict';
import { Injectable } from '@angular/core';
import $log from 'hlog';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../../../tipBasicComponents/grid/grid.types';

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
                "alignment": 'center',
                "dataField": 'securityGroup',
                "caption":   lang["SECURITY_GROUP"]
            },
            {
                "alignment": 'center',
                "dataField": 'securityDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'itarAllowFindPartForm',
                "caption":   lang["ALLOW_SECURITY_GROUP_TO_USE_THE_FIND_PART_NUMBER_FUNCTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'itarAllowFindProcessForm',
                "caption":   lang["ALLOW_SECURITY_GROUP_TO_USE_THE_FIND_PROCESS_CODE_FUNCTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'denyAppAccess',
                "caption":   lang["DO_NOT_ALLOW_APP_ACCESS"]
            },
            {
                "alignment": 'center',
                "dataField": 'licForViewOnlyAccess',
                "caption":   lang["LICENSED_FOR_VIEW_ONLY_ACCESS"]
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            }
        ];
        return columns;
    }
}
