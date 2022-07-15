// LINT_TAG 27E4B4D480736782AA460C01D59AA29373518C33301DDEBE5D1273A15E0E9C47
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { SubscriptionIdentifierListRequestDTO } from "src/sm_client/app/common/dataservice/dto/subscriptionIdentifierListRequestDTO.model";
import { ApqSubscriptionListRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqSubscriptionListRequestDTO.model";
import { ApqSubscriptionSaveUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqSubscriptionSaveUpdateRequestDTO.model";
import { ApqSubscriptionDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqSubscriptionDeleteRequestDTO.model";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: "root"
})
export class ApqSubscriptionService {
    constructor ( private angularDataService: AngularDataService ) {
    }

    getApqSubscriptionGridColumns ( lang: any, subscriptionIdentList = [] ) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang.LOGIN_ID,
                "cellTemplate": 'loginViewTemplate',
                "editCellTemplate": 'loginEditTemplate'
            },
            {
                "alignment": 'center',
                "dataField": 'subscriptionIdent',
                "caption":   lang.SUBSCRIPTION_IDENTIFIER,
                "lookup": {
                    dataSource: subscriptionIdentList,
                    valueExpr: 'subscriptionIdent',
                    displayExpr: 'subscriptionIdent'
                }
            },
            {
                "alignment":    'center',
                "dataField":    'firstName',
                "caption":      lang.FIRST_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'lastName',
                "caption":      lang.LAST_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'deptNum',
                "caption":      lang.DEPARTMENT_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'deptName',
                "caption":      lang.DEPARTMENT_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'phone',
                "caption":      lang.PHONE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'phoneExtension',
                "caption":      lang.PHONE_EXTENSION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'email',
                "caption":      lang.EMAIL,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'personnelTitle',
                "caption":      lang.TITLE_OCCUPATION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "dataType":     'date',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    getSubscriptionIdentifierList(params: SubscriptionIdentifierListRequestDTO) {
        return this.angularDataService.getSubscriptionIdentsForCodeMaintenance(params).pipe(map(result => result.body));
    }

    getApqSubscriptionList ( params: ApqSubscriptionListRequestDTO ) {
        return this.angularDataService.getApqSubscriptionList( params ).pipe(map(result => result.body));
    }

    updateSaveApqSubscriptionRelation ( params: ApqSubscriptionSaveUpdateRequestDTO ) {
        return this.angularDataService.updateSaveApqSubscriptionRelation( params ).pipe(map(result => result.body));
    }

    deleteApqSubscriptionRelation ( params: ApqSubscriptionDeleteRequestDTO ) {
        return this.angularDataService.deleteApqSubscriptionRelation( params ).pipe(map(result => result.body));
    }
}
