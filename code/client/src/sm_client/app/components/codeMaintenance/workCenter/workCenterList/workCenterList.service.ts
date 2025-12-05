'use strict';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})  
export class WorkCenterListService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'workCenterListGrid1',
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang['WORK_CENTER']
            },
            {
				"id":	'workCenterListGrid2',
                "alignment": 'center',
                "dataField": 'wcDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
				"id":	'workCenterListGrid3',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }
}