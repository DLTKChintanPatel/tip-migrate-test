'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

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
				"id":	'amCommodityCodeListGrid1',
                alignment: 'center',
                dataField: 'commRefNum',
                caption: lang['COMMODITY_CODE'],
            }, 
            {
				"id":	'amCommodityCodeListGrid2',
                alignment: 'center',
                dataField: 'commDesc',
                caption: lang['DESCRIPTION']
            }, 
            {
				"id":	'amCommodityCodeListGrid3',
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }
}
