import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "../../../tipBasicComponents/grid/grid.types";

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
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang["PART_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'partGroup',
                "caption":   lang["PART_GROUP"]
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang["OPERATION_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'lotsSkipped',
                "caption":   lang["SKIP_FREQUENCY"]
            },
            {
                "alignment": 'center',
                "dataField": 'currentSkipped',
                "caption":   lang["LOTS_SKIPPED"]
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "dataField": 'lastSkipDate',
                "caption":   lang["DATE_LAST_SKIPPED"]
            },
            {
                "alignment": 'center',
                "dataField": 'lastSkipSn',
                "caption":   lang["LAST_SN_SKIPPED"]
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "dataField": 'lastInspection',
                "caption":   lang["DATE_LAST_INSPECTED"]
            },
            {
                "alignment": 'center',
                "dataField": 'overrideDays',
                "caption":   lang["OVERRIDE_NUMBER_OF_DAYS"]
            },
            {
                "alignment": 'center',
                "dataField": 'qualLotsReq',
                "caption":   lang["QUALIFYING_LOTS_REQUESTED"]
            },
            {
                "alignment": 'center',
                "dataField": 'qualLotsCompl',
                "caption":   lang["QUALIFYING_LOTS_COMPLETED"]
            },
            {
                "alignment": 'center',
                "dataField": 'qualDays',
                "caption":   lang["QUALIFYING_DAYS"]
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["REVISED_BY"]
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateModified',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang["DATE_REVISED"]
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            }
        ];
        return columns;
    }
}