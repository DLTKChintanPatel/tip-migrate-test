// LINT_TAG C6CA89CC30F6FEE94B94E85B682967A3708AD2D1CC3E8B0063042CF54AB3A0B9
'use strict';
import { MaterialExpirSupOverrideRequestDTO } from './../../../../common/dataservice/dto/materialExpirSupOverrideRequestDTO.model';
import { QueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryRequestDTO.model';
import { Injectable } from '@angular/core';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from './../../../tipBasicComponents/grid/grid.types';
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root',
})
export class ViewTransactionsListService {
    constructor (private angularDataService: AngularDataService) {}

    getViewTransactionQueryList(params: QueryRequestDTO) {
        return this.angularDataService.getViewTransactionQueryList(params).pipe(
            map(response => response.body)
        );
    }

    getMaterialExpirViewOverrideList(params: MaterialExpirSupOverrideRequestDTO) {
        return this.angularDataService.getMaterialExpirViewOverrideList(params).pipe((
            map(response => response.body)
        ))
    }

    getMaterialExpirViewOverrideGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: Array<TipGridColumn> = [{
                alignment: 'center',
                dataField: 'whoApproved',
                caption:   lang["WHO_APPROVED"]
            },
            {
                alignment: 'center',
                dataField: 'dateApproved',
                dataType:  'datetime',
                caption:   lang["DATE"]
            },
            {
                alignment: 'center',
                dataField: 'comments',
                caption:   lang["COMMENTS"]
            },
        ];
        return columns;
    }

    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: Array<TipGridColumn> = [
            {
                alignment: 'center',
                dataField: 'transactionSn',
                dataType:  'number',
                caption:   lang["TRANSACTION_SN"]
            },
            {
                alignment: 'center',
                dataField: 'lotCode',
                caption:   lang["LOT_CODE"]
            },
            {
                alignment: 'center',
                dataField: 'container',
                caption:   lang["CONTAINER"]
            },
            {
                alignment: 'center',
                dataField: 'inventoryStatus',
                caption:   lang["INVENTORY_STATUS"]
            },
            {
                alignment: 'center',
                dataField: 'toolNum',
                caption:   lang["STORAGE_LOCATION"]
            },
            {
                alignment: 'center',
                dataField: 'poNumber',
                caption:   lang["PO_NUMBER"]
            },
            {
                alignment: 'center',
                dataField: 'poReleaseNum',
                caption:   lang["PO_RELEASE_NUMBER"]
            },
            {
                alignment: 'center',
                dataField: 'poLine',
                caption:   lang["PO_LINE_NUMBER"]
            },
            {
                alignment: 'center',
                dataField: 'supplier',
                caption:   lang["SUPPLIER"]
            },
            {
                alignment: 'center',
                dataField: 'vname',
                caption:   lang["SUPPLIER_NAME"]
            },
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption:   lang["SITE_CODE"]
            },
            {
                alignment: 'center',
                dataField: 'dateOfInventory',
                dataType:  'datetime',
                caption:   lang["DATE_OF_INVENTORY"]
            },
            {
                alignment: 'center',
                dataField: 'receivedBy',
                caption:   lang["RECEIVED_BY"]
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption:   lang["PART_NUMBER"]
            },
            {
                alignment: 'center',
                dataField: 'partDesc',
                caption:   lang["DESCRIPTION"]
            },
            {
                alignment: 'center',
                dataField: 'partPlanner',
                caption:   lang["PLANNER"]
            },
            {
                alignment: 'center',
                dataField: 'partBuyer',
                caption:   lang["BUYER"]
            },
            {
                alignment: 'center',
                dataField: 'mslLevel',
                caption:   lang["MOISTURE_SENSITIVITY_LEVEL"]
            },
            {
                alignment: 'center',
                dataField: 'cureType',
                caption:   lang["CURE_TYPE"]
            },
            {
                alignment: 'center',
                dataField: 'msdsNumber',
                caption:   lang["MSDS_NUMBER"]
            },
            {
                alignment: 'center',
                dataField: 'shelfLife',
                caption:   lang["SHELF_LIFE_DAYS"]
            },
            {
                alignment: 'center',
                dataField: 'roomLifeMinutes',
                caption:   lang["ROOM_LIFE_MINUTES"]
            },
            {
                alignment: 'center',
                dataField: 'shelfLifeExpirationDate',
                dataType:  'date',
                caption:   lang["SHELF_LIFE_EXPIRATION_DATE"]
            },
            {
                alignment: 'center',
                dataField: 'requalificationPerformed',
                dataType:  'number',
                caption:   lang["REQUALIFICATIONS_PERFORMED"]
            },
            {
                alignment: 'center',
                dataField: 'requalificationsAllowed',
                dataType:  'boolean',
                caption:   lang["REQUALIFICATIONS_ALLOWED"]
            },
            {
                alignment: 'center',
                dataField: 'remainingRoomMinutes',
                caption:   lang["REMAINING_ROOM_MINUTES"]
            },
            {
                alignment: 'center',
                dataField: 'receiverNumber',
                caption:   lang["RECEIVER_NUMBER"]
            },
            {
                alignment: 'center',
                dataField: 'dateReceiverCompleted',
                dataType:  'date',
                caption:   lang["DATE_RECEIVER_COMPLETED"]
            },
            {
                alignment: 'center',
                dataField: 'inspectedBy',
                caption:   lang["INSPECTED_BY"]
            },
            {
                alignment: 'center',
                dataField: 'receiverDisposition',
                caption:   lang["RECEIVER_DISPOSITION"]
            },
            {
                alignment: 'center',
                dataField: 'certificateNumber',
                caption:   lang["CERTIFICATE_NUMBER"]
            },
            {
                alignment: 'center',
                dataField: 'preReleaseNumber',
                caption:   lang["PRE_RELEASE_NUMBER"]
            },
            {
                alignment: 'center',
                dataField: 'shelfLifeWipExpirationDate',
                dataType:  'datetime',
                caption:   lang["SHELF_LIFE_WIP_EXPIRATION_DATE"]
            },
            {
                alignment: 'center',
                dataField: 'statusType',
                caption:   lang["TRANSACTION_TYPE"]
            },
            {
                alignment: 'center',
                dataField: 'roomTemperatureExpirationDate',
                dataType:  'datetime',
                caption:   lang["ROOM_TEMP_EXPIRATION"]
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption:   lang["TRANSACTED_BY"]
            },
            {
                alignment: 'center',
                dataField: 'dateRevised',
                dataType:  'datetime',
                caption:   lang["DATE_OF_TRANSACTION"]
            },
            {
                alignment: 'center',
                dataField: 'workOrder',
                caption:   lang["WORK_ORDER"]
            },
            {
                alignment: 'center',
                dataField: 'locationCode',
                caption:   lang["LOCATION_CODE"]
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption:   lang["REVISED_BY"]
            },
            {
                alignment: 'center',
                dataField: 'dateRevised',
                caption:   lang["DATE_REVISED"]
            },
            {
                alignment: 'center',
                dataField: 'stockRoomLocation',
                caption:   lang["STOCK_ROOM_LOCATION"]
            },
            {
                alignment: 'center',
                dataField: 'parentInventoryItemNumber',
                caption:   lang["PARENT_INVENTORY_ITEM_NUMBER"]
            },
        ];
        return columns;
    }
}
