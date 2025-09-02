import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})

export class IpSkipLotListService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'ipSkipLotListGrid1',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"]
            },
            {
				"id":	'ipSkipLotListGrid2',
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang["PART_REVISION"]
            },
            {
				"id":	'ipSkipLotListGrid3',
                "alignment": 'center',
                "dataField": 'partGroup',
                "caption":   lang["PART_GROUP"]
            },
            {
				"id":	'ipSkipLotListGrid4',
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang["OPERATION_CODE"]
            },
            {
				"id":	'ipSkipLotListGrid5',
                "alignment": 'center',
                "dataField": 'lotsSkipped',
                "caption":   lang["SKIP_FREQUENCY"]
            },
            {
				"id":	'ipSkipLotListGrid6',
                "alignment": 'center',
                "dataField": 'currentSkipped',
                "caption":   lang["LOTS_SKIPPED"]
            },
            {
				"id":	'ipSkipLotListGrid7',
                "alignment": 'center',
                "dataType":  'date',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "dataField": 'lastSkipDate',
                "caption":   lang["DATE_LAST_SKIPPED"]
            },
            {
				"id":	'ipSkipLotListGrid8',
                "alignment": 'center',
                "dataField": 'lastSkipSn',
                "caption":   lang["LAST_SN_SKIPPED"]
            },
            {
				"id":	'ipSkipLotListGrid9',
                "alignment": 'center',
                "dataType":  'date',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "dataField": 'lastInspection',
                "caption":   lang["DATE_LAST_INSPECTED"]
            },
            {
				"id":	'ipSkipLotListGrid10',
                "alignment": 'center',
                "dataField": 'overrideDays',
                "caption":   lang["OVERRIDE_NUMBER_OF_DAYS"]
            },
            {
				"id":	'ipSkipLotListGrid11',
                "alignment": 'center',
                "dataField": 'qualLotsReq',
                "caption":   lang["QUALIFYING_LOTS_REQUESTED"]
            },
            {
				"id":	'ipSkipLotListGrid12',
                "alignment": 'center',
                "dataField": 'qualLotsCompl',
                "caption":   lang["QUALIFYING_LOTS_COMPLETED"]
            },
            {
				"id":	'ipSkipLotListGrid13',
                "alignment": 'center',
                "dataField": 'qualDays',
                "caption":   lang["QUALIFYING_DAYS"]
            },
            {
				"id":	'ipSkipLotListGrid14',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["REVISED_BY"]
            },
            {
				"id":	'ipSkipLotListGrid15',
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateModified',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang["DATE_REVISED"]
            },
            {
				"id":	'ipSkipLotListGrid16',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            }
        ];
        return columns;
    }
}