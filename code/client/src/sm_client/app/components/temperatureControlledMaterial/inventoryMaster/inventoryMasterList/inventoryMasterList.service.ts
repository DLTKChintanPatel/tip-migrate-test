import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "../../../tipBasicComponents/grid/grid.types";
import { map } from "rxjs/operators";
import { TCMInventoryMassUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/tCMInventoryMassUpdateRequestDTO.model";
import { Observable } from "rxjs";
import { TCMInventoryMassUpdateResponseDTO } from "src/sm_client/app/common/dataservice/dto/tCMInventoryMassUpdateResponseDTO.model";
import { ModuleSetupRequestDTO } from "src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model";

@Injectable({
    providedIn: 'root'
})
export class InventoryMasterListService {
    constructor(private angularDataService: AngularDataService) {}

    massUpdateInventoryList(params: TCMInventoryMassUpdateRequestDTO): Observable<TCMInventoryMassUpdateResponseDTO> {
        return this.angularDataService.massUpdateInventoryList(params).pipe(
            map(res => res.body)
        );
    }

    getModuleSetupData(params: ModuleSetupRequestDTO) {
        return this.angularDataService.getModuleSetupData(params).pipe(map(response => response.body));
    }

    getListGridColumns(lang): TipGridColumn[] {
        return [
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang.LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'container',
                "dataType":  'string',
                "caption":   lang.CONTAINER
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryStatus',
                "caption":   lang.INVENTORY_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang.STORAGE_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'poReleaseNum',
                "caption":   lang.PO_RELEASE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'poLine',
                "caption":   lang.PO_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "caption":   lang.SM_SUPPLIER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateOfInventory',
                "dataType":  'datetime',
                "caption":   lang.DATE_OF_INVENTORY
            },
            {
                "alignment": 'center',
                "dataField": 'receivedBy',
                "caption":   lang.RECEIVED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'partPlanner',
                "caption":   lang.PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'partBuyer',
                "caption":   lang.BUYER
            },
            {
                "alignment": 'center',
                "dataField": 'mslLevel',
                "caption":   lang.MOISTURE_SENSITIVITY_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'cureType',
                "caption":   lang.CURE_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLife',
                "caption":   lang.SHELF_LIFE
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeExpirationDate',
                "dataType":  'date',
                "caption":   lang.SHELF_LIFE_EXPIRATION_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'requalificationPerformed',
                "caption":   lang.REQUALIFICATIONS_PERFORMED
            },
            {
                "alignment": 'center',
                "dataField": 'requalificationLimit',
                "caption":   lang.REQUALIFICATION_LIMIT
            },
            {
                "alignment": 'center',
                "dataField": 'remainingRoomMinutes',
                "caption":   lang.REMAINING_MECHANICAL_LIFE_MINUTES
            },
            {
                "alignment": 'center',
                "dataField": 'receiverNumber',
                "caption":   lang.RECEIVER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'dateReceiverCompleted',
                "dataType":  'date',
                "caption":   lang.DATE_RECEIVER_COMPLETED
            },
            {
                "alignment": 'center',
                "dataField": 'inspectedBy',
                "caption":   lang.INSPECTED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'receiverDisposition',
                "caption":   lang.RECEIVER_DISPOSITION
            },
            {
                "alignment": 'center',
                "dataField": 'certificateNumber',
                "caption":   lang.CERTIFICATE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'preReleaseNumber',
                "caption":   lang.PRE_RELEASE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'msdsNumber',
                "caption":   lang.SDS_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'dateContainerOpened',
                "dataType":  'date',
                "caption":   lang.DATE_CONTAINER_OPENED
            },
            {
                "alignment": 'center',
                "dataField": 'containerOpened',
                "caption":   lang.CONTAINER_OPENED
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.ORIGINAL_PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'customerId',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeDaysWip',
                "caption":   lang.SHELF_LIFE_WIP
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeWipExpirationDate',
                "dataType":  'date',
                "caption":   lang.SHELF_LIFE_WIP_EXPIRATION_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryItemNumber',
                "caption":   lang.INVENTORY_ITEM_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'dateRevised',
                "dataType":  'datetime',
                "caption":   lang.DATE_OF_TRANSACTION
            },
            {
                "alignment": 'center',
                "dataField": 'statusType',
                "dataType":  'string',
                "caption":   lang.STATUS_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'coolerLifeMinutes',
                "caption":   lang.COOLER_LIFE_MINUTES
            },
            {
                "alignment": 'center',
                "dataField": 'coolerLifeWarningMinutes',
                "caption":   lang.COOLER_LIFE_WARNING_MINUTES
            },
            {
                "alignment": 'center',
                "dataField": 'locationCode',
                "dataType":  'string',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'stockRoomLocation',
                "dataType":  'string',
                "caption":   lang.STOCK_ROOM_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'initialContainerQty',
                "caption":   lang.INITIAL_CONTAINER_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'purchasingUom',
                "caption":   lang.PURCHASING_UOM
            },
            {
                "alignment": 'center',
                "dataField": 'itemMasterUom',
                "caption":   lang.ITEM_MASTER_UOM
            },
            {
                "alignment": 'center',
                "dataField": 'receiverQuantity',
                "caption":   lang.RECEIVER_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'parentInventoryItemNumber',
                "caption":   lang.PARENT_INVENTORY_ITEM_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'remainingContainerQty',
                "caption":   lang.REMAINING_CONTAINER_QTY
            },
	        {
                "alignment": 'center',
                "dataField": 'storageLifeExpirationDate',
                "dataType":  'date',
                "caption":   lang.STORAGE_LIFE_EXPIRATION_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'remainingHandlingLifeMinutes',
                "caption":   lang.REMAINING_HANDLING_LIFE_MINUTES
            },
            {
                "alignment": 'center',
                "dataField": 'stagingLifeMinutes',
                "caption":   lang.STAGING_LIFE_MINUTES
            }
        ];
    }

    getInventoryMasterMassGridColumns(lang): TipGridColumn[] {
        return [
            {
                "alignment": 'center',
                "dataField": 'inventoryItemNumber',
                "caption":   lang.INVENTORY_ITEM_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeExpirationDate',
                "dataType":  'date',
                "caption":   lang.SHELF_LIFE_EXPIRATION_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'storageLifeExpirationDate',
                "dataType":  'date',
                "caption":   lang.STORAGE_LIFE_EXPIRATION_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeWipExpirationDate',
                "dataType":  'date',
                "caption":   lang.SHELF_LIFE_WIP_EXPIRATION_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'remainingRoomMinutes',
                "caption":   lang.REMAINING_MECHANICAL_LIFE_MINUTES
            },
            {
                "alignment": 'center',
                "dataField": 'remainingHandlingLifeMinutes',
                "caption":   lang.REMAINING_HANDLING_LIFE_MINUTES
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryStatus',
                "caption":   lang.INVENTORY_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'reqLimitByPerformed',
                "caption":   lang.REQUALIFICATION_LIMIT_VS_PERFORMED
            },
            {
                "alignment": 'center',
                "dataField": 'preReleaseNumber',
                "caption":   lang.PRE_RELEASE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'remainingContainerQty',
                "caption":   lang.REMAINING_CONTAINER_QTY
            },
            // New columns for Enhanced Modal (JMW-0001.15)
            {
                "alignment": 'center',
                "dataField": 'newLifeLimitExpDate',
                "dataType":  'date',
                "caption":   lang.NEW_LIFE_LIMIT_EXP_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'handlingLifeMinutes',
                "caption":   lang.HANDLING_LIFE_MINUTES
            },
            {
                "alignment": 'center',
                "dataField": 'roomLifeMinutes',
                "caption":   lang.MECHANICAL_LIFE_MINUTES
            },
            {
                "alignment": 'center',
                "dataField": 'stagingLifeMinutes',
                "caption":   lang.STAGING_LIFE_MINUTES
            },
            {
                "alignment": 'center',
                "dataField": 'accumulatedTime',
                "caption":   lang.ACCUMULATED_TIME
            }
        ];
    }
}
