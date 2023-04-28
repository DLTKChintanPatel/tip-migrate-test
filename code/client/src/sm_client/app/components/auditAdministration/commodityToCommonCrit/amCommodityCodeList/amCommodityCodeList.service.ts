'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "../../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})
export class AmCommodityCodeListService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getCommodityListGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
                alignment: 'center',
                dataField: 'commRefNum',
                caption: lang['COMMODITY_CODE'],
            }, 
            {
                alignment: 'center',
                dataField: 'commDesc',
                caption: lang['DESCRIPTION']
            }, 
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }
}
