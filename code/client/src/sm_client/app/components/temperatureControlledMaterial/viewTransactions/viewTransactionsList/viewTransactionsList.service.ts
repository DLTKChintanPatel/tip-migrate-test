// LINT_TAG C6CA89CC30F6FEE94B94E85B682967A3708AD2D1CC3E8B0063042CF54AB3A0B9
'use strict';
import { MaterialExpirSupOverrideRequestDTO } from './src/sm_client/app/common/dataservice/dto/materialExpirSupOverrideRequestDTO.model';
import { QueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryRequestDTO.model';
import { Injectable } from '@angular/core';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from './src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { map } from 'rxjs/operators';
import { ModuleSetupRequestDTO } from "src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model";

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

    getModuleSetupData(params: ModuleSetupRequestDTO) {
        return this.angularDataService.getModuleSetupData(params).pipe(map(response => response.body));
    }

    getMaterialExpirViewOverrideGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: Array<TipGridColumn> = [{
                alignment: 'center',
                dataField: 'whoApproved',
                caption:   lang["WHO_APPROVED"]
            },
            {
				"id":	'viewTransactionsListGrid1',
                alignment: 'center',
                dataField: 'dateApproved',
                dataType:  'datetime',
                caption:   lang["DATE"]
            },
            {
				"id":	'viewTransactionsListGrid2',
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
				"id":	'viewTransactionsListGrid3',
                alignment: 'center',
                dataField: 'transactionSn',
                dataType:  'number',
                caption:   lang["TRANSACTION_SN"]
            },
            {
				"id":	'viewTransactionsListGrid4',
                alignment: 'center',
                dataField: 'lotCode',
                caption:   lang["LOT_CODE"]
            },
            {
				"id":	'viewTransactionsListGrid5',
                alignment: 'center',
                dataField: 'container',
                caption:   lang["CONTAINER"]
            },
            {
				"id":	'viewTransactionsListGrid6',
                alignment: 'center',
                dataField: 'inventoryStatus',
                caption:   lang["INVENTORY_STATUS"]
            },
            {
				"id":	'viewTransactionsListGrid7',
                alignment: 'center',
                dataField: 'toolNum',
                caption:   lang["STORAGE_LOCATION"]
            },
            {
				"id":	'viewTransactionsListGrid8',
                alignment: 'center',
                dataField: 'poNumber',
                caption:   lang["PO_NUMBER"]
            },
            {
				"id":	'viewTransactionsListGrid9',
                alignment: 'center',
                dataField: 'poReleaseNum',
                caption:   lang["PO_RELEASE_NUMBER"]
            },
            {
				"id":	'viewTransactionsListGrid10',
                alignment: 'center',
                dataField: 'poLine',
                caption:   lang["PO_LINE_NUMBER"]
            },
            {
				"id":	'viewTransactionsListGrid11',
                alignment: 'center',
                dataField: 'supplier',
                caption:   lang["SUPPLIER"]
            },
            {
				"id":	'viewTransactionsListGrid12',
                alignment: 'center',
                dataField: 'vname',
                caption:   lang["SUPPLIER_NAME"]
            },
            {
				"id":	'viewTransactionsListGrid13',
                alignment: 'center',
                dataField: 'siteCode',
                caption:   lang["SITE_CODE"]
            },
            {
				"id":	'viewTransactionsListGrid14',
                alignment: 'center',
                dataField: 'dateOfInventory',
                dataType:  'datetime',
                caption:   lang["DATE_OF_INVENTORY"]
            },
            {
				"id":	'viewTransactionsListGrid15',
                alignment: 'center',
                dataField: 'receivedBy',
                caption:   lang["RECEIVED_BY"]
            },
            {
				"id":	'viewTransactionsListGrid16',
                alignment: 'center',
                dataField: 'partNumber',
                caption:   lang["PART_NUMBER"]
            },
            {
				"id":	'viewTransactionsListGrid17',
                alignment: 'center',
                dataField: 'partDesc',
                caption:   lang["DESCRIPTION"]
            },
            {
				"id":	'viewTransactionsListGrid18',
                alignment: 'center',
                dataField: 'partPlanner',
                caption:   lang["PLANNER"]
            },
            {
				"id":	'viewTransactionsListGrid19',
                alignment: 'center',
                dataField: 'partBuyer',
                caption:   lang["BUYER"]
            },
            {
				"id":	'viewTransactionsListGrid20',
                alignment: 'center',
                dataField: 'mslLevel',
                caption:   lang["MOISTURE_SENSITIVITY_LEVEL"]
            },
            {
				"id":	'viewTransactionsListGrid21',
                alignment: 'center',
                dataField: 'cureType',
                caption:   lang["CURE_TYPE"]
            },
            {
				"id":	'viewTransactionsListGrid22',
                alignment: 'center',
                dataField: 'msdsNumber',
                caption:   lang["MSDS_NUMBER"]
            },
            {
				"id":	'viewTransactionsListGrid23',
                alignment: 'center',
                dataField: 'shelfLife',
                caption:   lang["SHELF_LIFE_DAYS"]
            },
            {
				"id":	'viewTransactionsListGrid24',
                alignment: 'center',
                dataField: 'roomLifeMinutes',
                caption:   lang["MECHANICAL_LIFE_MINUTES"]
            },
            {
				"id":	'viewTransactionsListGrid25',
                alignment: 'center',
                dataField: 'shelfLifeExpirationDate',
                dataType:  'date',
                caption:   lang["SHELF_LIFE_EXPIRATION_DATE"]
            },
            {
				"id":	'viewTransactionsListGrid26',
                alignment: 'center',
                dataField: 'requalificationPerformed',
                dataType:  'number',
                caption:   lang["REQUALIFICATIONS_PERFORMED"]
            },
            {
				"id":	'viewTransactionsListGrid27',
                alignment: 'center',
                dataField: 'requalificationsAllowed',
                dataType:  'boolean',
                caption:   lang["REQUALIFICATIONS_ALLOWED"]
            },
            {
				"id":	'viewTransactionsListGrid28',
                alignment: 'center',
                dataField: 'remainingRoomMinutes',
                caption:   lang["REMAINING_MECHANICAL_LIFE_MINUTES"]
            },
            {
				"id":	'viewTransactionsListGrid29',
                alignment: 'center',
                dataField: 'receiverNumber',
                caption:   lang["RECEIVER_NUMBER"]
            },
            {
				"id":	'viewTransactionsListGrid30',
                alignment: 'center',
                dataField: 'dateReceiverCompleted',
                dataType:  'date',
                caption:   lang["DATE_RECEIVER_COMPLETED"]
            },
            {
				"id":	'viewTransactionsListGrid31',
                alignment: 'center',
                dataField: 'inspectedBy',
                caption:   lang["INSPECTED_BY"]
            },
            {
				"id":	'viewTransactionsListGrid32',
                alignment: 'center',
                dataField: 'receiverDisposition',
                caption:   lang["RECEIVER_DISPOSITION"]
            },
            {
				"id":	'viewTransactionsListGrid33',
                alignment: 'center',
                dataField: 'certificateNumber',
                caption:   lang["CERTIFICATE_NUMBER"]
            },
            {
				"id":	'viewTransactionsListGrid34',
                alignment: 'center',
                dataField: 'preReleaseNumber',
                caption:   lang["PRE_RELEASE_NUMBER"]
            },
            {
				"id":	'viewTransactionsListGrid35',
                alignment: 'center',
                dataField: 'shelfLifeWipExpirationDate',
                dataType:  'datetime',
                caption:   lang["SHELF_LIFE_WIP_EXPIRATION_DATE"]
            },
            {
				"id":	'viewTransactionsListGrid36',
                alignment: 'center',
                dataField: 'statusType',
                caption:   lang["TRANSACTION_TYPE"]
            },
            {
				"id":	'viewTransactionsListGrid37',
                alignment: 'center',
                dataField: 'roomTemperatureExpirationDate',
                dataType:  'datetime',
                caption:   lang["MECHANICAL_LIFE_EXPIRATION_DATE"]
            },
            {
				"id":	'viewTransactionsListGrid38',
                alignment: 'center',
                dataField: 'revisedBy',
                caption:   lang["TRANSACTED_BY"]
            },
            {
				"id":	'viewTransactionsListGrid39',
                alignment: 'center',
                dataField: 'dateRevised',
                dataType:  'datetime',
                caption:   lang["DATE_OF_TRANSACTION"]
            },
            {
				"id":	'viewTransactionsListGrid40',
                alignment: 'center',
                dataField: 'workOrder',
                caption:   lang["WORK_ORDER"]
            },
            {
				"id":	'viewTransactionsListGrid41',
                alignment: 'center',
                dataField: 'locationCode',
                caption:   lang["LOCATION_CODE"]
            },
            {
				"id":	'viewTransactionsListGrid42',
                alignment: 'center',
                dataField: 'revisedBy',
                caption:   lang["REVISED_BY"]
            },
            {
				"id":	'viewTransactionsListGrid43',
                alignment: 'center',
                dataField: 'dateRevised',
                dataType:  'datetime',
                caption:   lang["DATE_REVISED"]
            },
            {
				"id":	'viewTransactionsListGrid44',
                alignment: 'center',
                dataField: 'stockRoomLocation',
                caption:   lang["STOCK_ROOM_LOCATION"]
            },
            {
				"id":	'viewTransactionsListGrid45',
                alignment: 'center',
                dataField: 'parentInventoryItemNumber',
                caption:   lang["PARENT_INVENTORY_ITEM_NUMBER"]
            },
            {
				"id":	'viewTransactionsListGrid46',
                alignment: 'center',
                dataField: 'remainingHandlingLifeMinutes',
                caption:   lang["REMAINING_HANDLING_LIFE_MINUTES"]
            },
            {
				"id":	'viewTransactionsListGrid47',
                alignment: 'center',
                dataField: 'handlingLifeExpirationDate',
                dataType:  'datetime',
                // format:    'MM/dd/yyyy HH:mm:ss',
                caption:   lang["HANDLING_LIFE_EXPIRATION_DATE"]
            },
            {
				"id":	'viewTransactionsListGrid48',
                alignment: 'center',
                dataField: 'handlingLifeMinutes',
                caption:   lang["HANDLING_LIFE_MINUTES"]
            }
        ];
        return columns;
    }
}
