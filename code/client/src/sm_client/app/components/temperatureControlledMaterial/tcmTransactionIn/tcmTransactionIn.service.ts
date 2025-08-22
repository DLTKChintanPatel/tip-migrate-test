import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { map } from "rxjs/operators";
import { GetInventoryRecordListForTransactionRequestDTO } from "src/sm_client/app/common/dataservice/dto/getInventoryRecordListForTransactionRequestDTO.model";
import { GtAssetToStockRoomDTO } from "src/sm_client/app/common/dataservice/dto/gtAssetToStockRoomDTO.model";
import { GtToolNumRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtToolNumRequestDTO.model";
import { SaveTcmTransactionInRecordRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveTcmTransactionInRecordRequestDTO.model";
import { SplitInventoryItemTransactionInRequestDTO } from "src/sm_client/app/common/dataservice/dto/splitInventoryItemTransactionInRequestDTO.model";
import { StockRoomValidationRequestDTO } from "src/sm_client/app/common/dataservice/dto/stockRoomValidationRequestDTO.model";
import { TcmInventoryBaseReqDTO } from "src/sm_client/app/common/dataservice/dto/tcmInventoryBaseReqDTO.model";
import { GetInventoryRecordForTransactionOutResponseDTO } from "src/sm_client/app/common/dataservice/dto/getInventoryRecordForTransactionOutResponseDTO.model";
import { Observable } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class TcmTransactionInService {
    constructor(private angularDataService: AngularDataService){}

    getTcmImSetup(params: BaseRequestDTO) {
        return this.angularDataService.getTcmImSetup(params).pipe(
            map(response => response.body)
        )
    }

    tcmWarningOverdueFreezerOrCoolerCalibrations(params: GtToolNumRequestDTO) {
        return this.angularDataService.tcmWarningOverdueFreezerOrCoolerCalibrations(params).pipe(
            map(res => res.body)
        );
    }

    saveTcmTransactionInRecord(params: SaveTcmTransactionInRecordRequestDTO) {
        return this.angularDataService.saveTcmTransactionInRecord(params).pipe(
            map(res => res.body)
        );
    }

    validateStockRoomLocation(params: StockRoomValidationRequestDTO) {
        return this.angularDataService.validateStockRoomLocation(params).pipe(
            map(res => res.body)
        );
    }

    getInventoryRecordForTransactionIn(params: GetInventoryRecordListForTransactionRequestDTO) {
        return this.angularDataService.getInventoryRecordForTransactionIn(params).pipe(
            map(res => res.body)
        );
    }

    splitInventoryItemTransactionIn(params: SplitInventoryItemTransactionInRequestDTO): Observable<GetInventoryRecordForTransactionOutResponseDTO> {
        return this.angularDataService.splitInventoryItemTransactionIn(params).pipe(
            map(res => res.body)
        );
    }

    getAssetToStockRoomLocationRelList(params: GtAssetToStockRoomDTO) {
        return this.angularDataService.getAssetToStockRoomLocationRelList(params).pipe(
            map(res => res.body)
        );
    }

    getPnListByInventoryNumber(params: TcmInventoryBaseReqDTO) {
        return this.angularDataService.getPnListByInventoryNumber(params).pipe(
            map(res => res.body)
        );
    }

    getGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment":     'center',
                "dataField":     'transactionIn',
                "dataType":      'boolean',
                "caption":       lang.TRANSACTION_IN,
                "allowEditing":  true,
                "fixed":         true,
                "fixedPosition": 'left'
            },
            {
                "alignment":    'center',
                "dataField":    'parentWorkOrder',
                "allowEditing": false,
                "caption":      lang.WORK_ORDER,
                "visible":      false
            },
            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "allowEditing": false,
                "caption":      lang.CHILD_WORK_ORDER,
                "visible":      false
            },
            {
                "alignment":    'center',
                "dataField":    'allocationStatus',
                "allowEditing": false,
                "caption":      lang.ALLOCATION_STATUS,
                "visible":      false
            },
            {
                "alignment":    'center',
                "dataField":    'inventoryItemNumber',
                "allowEditing": false,
                "caption":      lang.INVENTORY_ITEM_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'inventoryStatus',
                "allowEditing": false,
                "caption":      lang.INVENTORY_STATUS
            },
            {
                "alignment":    'center',
                "dataField":    'partNumber',
                "allowEditing": false,
                "caption":      lang.PART_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'partDesc',
                "allowEditing": false,
                "caption":      lang.DESCRIPTION
            },
            {
                "alignment":    'center',
                "dataField":    'lotCode',
                "allowEditing": false,
                "caption":      lang.LOT_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'container',
                "allowEditing": false,
                "caption":      lang.CONTAINER
            },
            {
                "alignment":    'center',
                "dataField":    'shelfLifeExpirationDate',
                "caption":      lang.SHELF_EXPIRATION_DATE,
                "allowEditing": false,
                "format":       'MM/dd/yyyy hh:mm',
                "dataType":     'date'
            },
            {
                "alignment":    'center',
                "dataField":    'remainingRoomMinutes',
                "allowEditing": false,
                "caption":      lang.REMAINING_MECHANICAL_LIFE_MINUTES
            },
            {
                "alignment":    'center',
                "dataField":    'preReleaseNumber',
                "allowEditing": false,
                "caption":      lang.PRE_RELEASE_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'shelfLifeWipExpirationDate',
                "dataType":     'date',
                "allowEditing": false,
                "caption":      lang.SHELF_LIFE_WIP_EXPIRATION_DATE
            },
            {
                "alignment":    'center',
                "dataField":    'stockRoomLocation',
                "allowEditing": false,
                "caption":      lang.STOCK_ROOM_LOCATION
            },
            {
                "alignment":    'center',
                "dataField":    'initialContainerQty',
                "allowEditing": false,
                "caption":      lang["INITIAL_CONTAINER_QTY"]
            },
            {
                "alignment":    'center',
                "dataField":    'remainingContainerQty',
                "allowEditing": false,
                "caption":      lang["REMAINING_CONTAINER_QTY"]
            },
            {
                "alignment":    'center',
                "dataField":    'remainingHandlingLifeMinutes',
                "allowEditing": false,
                "caption":      lang.REMAINING_HANDLING_LIFE_MINUTES
            },
        ];
        return columns;
    }

    getSplitRecordListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        return [
            {
                "alignment":    'center',
                "dataField":    'inventoryItemNumber',
                "allowEditing": false,
                "caption":      lang["INVENTORY_ITEM_NUMBER"]
            },
            {
                "alignment":     'center',
                "dataField":     'initialContainerQty',
                "dataType":      'number',
                "allowEditing":  true,
                "caption":       lang["INITIAL_RECORD_QUANTITY"]
            }
        ];
    }
}
