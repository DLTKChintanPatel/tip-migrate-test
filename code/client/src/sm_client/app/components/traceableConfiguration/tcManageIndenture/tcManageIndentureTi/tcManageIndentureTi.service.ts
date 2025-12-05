'use strict';

import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})

export class TcManageIndentureTiService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getTcTiListGridColumns(lang : Map<string, string>) : Array<TipGridColumn> {
        return [
            {
                "alignment": "center",
                "dataField": 'serialnum',
                "caption":   lang['SERIAL_NUMBER'],
            }, {
                "alignment": "center",
                "dataField": 'snsn',
                "caption":   lang['SEQUENCE_NUMBER'],
            }, {
                "alignment": "center",
                "dataField": 'dateCodeQuantity',
                "caption":   lang['INSPECTION_QUANTITY'],
            }, {
                "alignment": "center",
                "dataField": 'defectQty',
                "caption":   lang['DEFECT_QUANTITY'],
            }, {
                "alignment": "center",
                "dataField": 'defectnum',
                "caption":   lang['DEFECT_NUMBER'],
            }, {
                "alignment": "center",
                "dataField": 'retestInsp',
                "caption":   lang['REINSPECTION'],
                "dataType":  'boolean'
            }, {
                "alignment": "center",
                "dataField": 'operation',
                "caption":   lang['OPERATION_CODE'],
            }, {
                "alignment": "center",
                "dataField": 'stepOrder',
                "caption":   lang['OPERATION'],
            }, {
                "alignment": "center",
                "dataField": 'stepOrderSub',
                "caption":   lang['STEP_ORDER_SUB'],
            }, {
                "alignment": "center",
                "dataField": 'opdatetime',
                "caption":   lang['DATE_COMPLETE'],
                "dataType":  'string'
            }, {
                "alignment": "center",
                "dataField": 'operator',
                "caption":   lang['COMPLETE_BY'],
            }
        ];
    }
}