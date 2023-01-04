'use strict';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "../../../tipBasicComponents/grid/grid.types";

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
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang['WORK_CENTER']
            },
            {
                "alignment": 'center',
                "dataField": 'wcDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }
}