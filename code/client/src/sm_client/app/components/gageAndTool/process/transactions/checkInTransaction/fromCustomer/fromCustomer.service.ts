// LINT_TAG 2D232C3C5BB13623DC401319F949CFA975F760B0869E05C62E693E0035A8B8F5
'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipTreeListColumn } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types";

@Injectable({
    providedIn: 'root',
})
export class CheckInTransactionFromCustomerService {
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
                dataField: 'testStationNum',
                caption: lang['PARENT_TOOLNUMBER']
            },
            {
                alignment: 'center',
                dataField: 'toolNumDesc',
                caption: lang['DESCRIPTION']
            },
            {
                alignment: 'center',
                dataType: 'date',
                dataField: 'calDueDate',
                caption: lang['DATE_NEXT_CALIBRATION_DUE']
            },
            {
                alignment: 'center',
                dataField: 'location',
                caption: lang['STOCK_ROOM_LOCATION']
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
                dataField: 'transOutDisplayMessage',
                caption: lang['TRANS_OUT_DISPLAY_MESSAGE']
            },
            {
                alignment: 'center',
                dataField: 'gtStatusCode',
                caption: lang['ASSET_STATUS']
            },
            {
                alignment: 'center',
                dataField: '???',
                caption: lang['RECALCULATE_CALIBRATION_DUE_DATE']
            },
            {
                alignment: 'center',
                dataType: 'date',
                dataField: 'statusCodeDate',
                caption: lang['DATE_STATUS_REVISED']
            },
            {
                alignment: 'center',
                dataType: 'date',
                dataField: 'recalcCalStatusDate',
                caption: lang['RECALCULATE_CALIBRATION_STATUS_DATE']
            },
            {
                alignment: 'center',
                dataField: '???',
                caption: lang['IS_DATE_RECALCULATED']
            },
            {
                alignment: 'center',
                dataField: 'customerNumber',
                caption: lang['CUSTOMER_NUMBER']
            },
            {
                alignment: 'center',
                dataField: 'customerName',
                caption: lang['CUSTOMER_NAME']
            },
            {
                alignment: 'center',
                dataField: 'programCode',
                caption: lang['PROGRAM_CODE']
            },
            {
                alignment: 'center',
                dataField: 'owningContract',
                caption: lang['OWNING_CONTRACT']
            },
            {
                alignment: 'center',
                dataField: 'receivingDocument',
                caption: lang['RECEIVING_DOCUMENT']
            },
            {
                alignment: 'center',
                dataField: 'inStockRoom',
                caption: lang['IN_STOCK_ROOM']
            },
            {
                alignment: 'center',
                dataField: 'contractAuthDoc',
                caption: lang['AUTHORIZING_DOCUMENT_NUMBER']
            },
            {
                alignment: 'center',
                dataType: 'date',
                dataField: 'contractAuthDate',
                caption: lang['DATE_OF_AUTHORIZING_DOCUMENT']
            },
            {
                alignment: 'center',
                dataType: 'date',
                dataField: 'contractPostDate',
                caption: lang['DATE_CONTRACT_POSTED']
            },
            {
                alignment: 'center',
                dataField: '???',
                caption: lang['DATE_TAKEN']
            },
            {
                alignment: 'center',
                dataField: '???',
                caption: lang['MAINTENANCE_DETAILS_NEEDED']
            },
            {
                alignment: 'center',
                dataField: 'storedUid',
                caption: lang['STORED_UID']
            },
            {
                alignment: 'center',
                dataField: 'concatenatedUid',
                caption: lang['CONCATENATED_UID']
            },
            {
                alignment: 'center',
                dataField: '???',
                caption: lang['SHIPPING_DOCUMENTS']
            },
        ];
        return columns;
    }
}
