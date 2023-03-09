// LINT_TAG FE2ED42D77512CA6FCB3B2E81EA600C77FE13FEF2BC30698C57D57ABCCA7790F
'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipTreeListColumn } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types";

@Injectable({
    providedIn: 'root',
})
export class CheckInTransactionFromSupplierService {
    constructor(private angularDataService: AngularDataService) {
    }

    getTreeListColumns(lang: Map<string, string>): Array<TipTreeListColumn> {
        let columns: Array<TipTreeListColumn> = [
            {
                alignment: 'left',
                dataField: 'toolNum',
                caption: lang['ASSET_NUMBER']
            },
            {
                alignment: 'center',
                dataField: 'toolNumDesc',
                caption: lang['DESCRIPTION']
            },
            {
                alignment: 'center',
                dataField: 'testStationNum',
                caption: lang['TEST_STATION_NUMBER']
            },
            {
                alignment: 'center',
                dataField: 'outLocation', // vend use only
                caption: lang['OUT_STOCK_ROOM_LOCATION']
            },
            {
                alignment: 'center',
                dataField: 'vnumber',
                caption: lang['SUPPLIER']
            },
            {
                alignment: 'center',
                dataField: 'vname',
                caption: lang['SUPPLIER_NAME']
            },
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang['SITE_CODE']
            },
            {
                alignment: 'center',
                dataField: 'shipperNumber', // vend use only
                caption: lang['SHIPPER_NUMBER']
            },
            {
                alignment: 'center',
                dataType: 'date',
                dataField: 'shipperDate', // vend use only
                caption: lang['DATE_OF_SHIPPER_DOCUMENT']
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang['PART_NUMBER']
            },
            {
                alignment: 'center',
                dataField: 'partDesc',
                caption: lang['PART_DESCRIPTION']
            },
            {
                alignment: 'center',
                dataField: 'partRevision',
                caption: lang['PART_REVISION']
            },
            {
                alignment: 'center',
                dataType: 'date',
                dataField: 'lastCalDate',
                caption: lang['DATE_LAST_CALIBRATED']
            },
            {
                alignment: 'center',
                dataField: 'poNumber',
                caption: lang['PO_NUMBER']
            },
            {
                alignment: 'center',
                dataField: 'lineNumber',
                caption: lang['PO_LINE_NUMBER']
            },
            {
                alignment: 'center',
                dataType: 'date',
                dataField: 'dueDate',
                caption: lang['DATE_OF_EXPECTED_RETURN']
            },
            {
                alignment: 'center',
                dataType: 'date',
                dataField: 'outDate', // vend use only
                caption: lang['DATE_SENT']
            },
            {
                alignment: 'center',
                dataField: 'outStockRoom', // vend use only
                caption: lang['OUT_STOCK_ROOM']
            },
            {
                alignment: 'center',
                dataField: 'certificateNum',
                caption: lang['CERTIFICATION_NUMBER']
            },
            {
                alignment: 'center',
                dataType: 'date',
                dataField: 'calDueDate',
                caption: lang['DATE_NEXT_CALIBRATION_DUE']
            },
            {
                alignment: 'center',
                dataField: 'contractAuthDoc',
                caption: lang['AUTHORIZING_DOCUMENT_NUMBER']
            },
            {
                alignment: 'center',
                dataField: 'location',
                caption: lang['IN_STOCK_ROOM_LOCATION']
            },
            {
                alignment: 'center',
                dataField: 'calibrationCost',
                caption: lang['CALIBRATION_COST']
            },
            {
                alignment: 'center',
                dataType: 'date',
                dataField: 'contractAuthDate',
                caption: lang['DATE_OF_AUTHORIZING_DOCUMENT']
            },
            {
                alignment: 'center',
                dataField: 'maintenanceDetailsUpdated',
                caption: lang['MAINTENANCE_DETAILS_UPDATED']
            },
            {
                alignment: 'center',
                dataField: 'maintenanceDetailsNeeded',
                dataType: 'boolean',
                caption: lang['MAINTENANCE_DETAILS_NEEDED']
            },
            {
                alignment: 'center',
                dataField: 'gtStatusCode',
                caption: lang['ASSET_STATUS']
            },
            {
                alignment: 'center',
                dataType: 'date',
                dataField: 'inDateCompleted', // vend use only
                caption: lang['DATE_CALIBRATION_COMPLETED']
            },
            {
                alignment: 'center',
                dataField: '???',
                caption: lang['IS_DATE_CALIBRATION_COMPLETED_CHANGED']
            },
        ];
        return columns;
    }
}
