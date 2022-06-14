'use strict';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "../../../tipBasicComponents/grid/grid.types";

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
                alignment: 'center',
                dataField: 'subscriptionIdent',
                caption: lang["SUBSCRIPTION_IDENTIFIER"]
            },
            {
                alignment: 'center',
                dataField: 'subscriptionDesc',
                caption: lang["DESCRIPTION"]
            },
            {
                alignment: 'center',
                dataField: 'tipDefault',
                caption:    lang["TIP_DEFAULT"],
                dataType:   'boolean',
                calculateCellValue: (data) => data.tipDefault === 'T',
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang["BUSINESS_UNIT"]
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption:   lang["REVISED_BY"]
            },
            {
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