'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { AmCommToCritSaveOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/amCommToCritSaveOrUpdateRequestDTO.model";
import { GetAmCommodityCodeToCommonCritListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getAmCommodityCodeToCommonCritListRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})
export class AmCommodityToCommonCritService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getCommodityToCommonCritListGridColumns(lang: Map<string, string>){
        let columns: Array<TipGridColumn> = [
            {
				"id":	'amCommodityToCommonCritGrid1',
                alignment: 'center',
                dataField: 'critCode',
                caption: lang['COMMON_CRITERIA_CODE'],
                cellTemplate: "critCodeViewTemplate",
                editCellTemplate: "critCodeEditTemplate"
            }, 
            {
				"id":	'amCommodityToCommonCritGrid2',
                alignment: 'center',
                dataField: 'critDesc',
                caption: lang['DESCRIPTION'],
                allowEditing: false
            }, 
            {
				"id":	'amCommodityToCommonCritGrid3',
                alignment: 'center',
                dataField: 'critCodeOrder',
                caption: lang['DISPLAY_ORDER'],
            }, 
            {
				"id":	'amCommodityToCommonCritGrid4',
                alignment: 'center',
                dataField: 'origBusinessUnit',
                caption: lang['ORIGINATING_BUSINESS_UNIT'],
                allowEditing: false
            },
            {
				"id":	'amCommodityToCommonCritGrid5',
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang['BUSINESS_UNIT'],
                allowEditing: false
            },
            {
				"id":	'amCommodityToCommonCritGrid6',
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang['DATE_REVISED'],
                dataType: 'date',
                format: 'M/d/yyyy',
                allowEditing: false
            },
            {
				"id":	'amCommodityToCommonCritGrid7',
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang['REVISED_BY'],
                allowEditing: false
            }
        ];
        return columns;

    }

    saveCommodityToCommonCritData(request: AmCommToCritSaveOrUpdateRequestDTO){
        return this.angularDataService.saveCommodityToCommonCritData(request).pipe(map(result => result.body));
    }

    getCommodityToCommonCriteriaList(request: GetAmCommodityCodeToCommonCritListRequestDTO){
        return this.angularDataService.getCommodityToCommonCriteriaList(request).pipe(map(result => result.body));
    }
}