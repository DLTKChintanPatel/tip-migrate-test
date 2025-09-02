'use strict';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})  
export class SubscriptionIdentifierListService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'subscriptionIdentifierListGrid1',
                alignment: 'center',
                dataField: 'subscriptionIdent',
                caption: lang["SUBSCRIPTION_IDENTIFIER"]
            },
            {
				"id":	'subscriptionIdentifierListGrid2',
                alignment: 'center',
                dataField: 'subscriptionDesc',
                caption: lang["DESCRIPTION"]
            },
            {
				"id":	'subscriptionIdentifierListGrid3',
                alignment: 'center',
                dataField: 'tipDefault',
                caption:    lang["TIP_DEFAULT"],
                dataType:   'boolean',
                calculateCellValue: (data) => data.tipDefault === 'T',
            },
            {
				"id":	'subscriptionIdentifierListGrid4',
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang["BUSINESS_UNIT"]
            },
            {
				"id":	'subscriptionIdentifierListGrid5',
                alignment: 'center',
                dataField: 'revisedBy',
                caption:   lang["REVISED_BY"]
            },
            {
				"id":	'subscriptionIdentifierListGrid6',
                alignment: 'center',
                dataType:  'date',
                caption:   lang["DATE_REVISED"],
                dataField: 'dateRevised',
                format:    'MM/dd/yyyy HH:mm:ss',
            }

        ]
        return columns;
    }
}