'use strict';
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { GetInventoryRecordForTransactionOutResponseDTO } from "src/sm_client/app/common/dataservice/dto/getInventoryRecordForTransactionOutResponseDTO.model";
import { TCMAllocationStatusListRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcmAllocationStatusListRequestDTO.model";
import { TcmFilteredWorkOrderBomRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcmFilteredWorkOrderBomRequestDTO.model";
import { TcmInventoryBaseReqDTO } from "src/sm_client/app/common/dataservice/dto/tcmInventoryBaseReqDTO.model";
import { WorkOrderRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";
import { GetInventoryRecordListForTransactionRequestDTO } from "src/sm_client/app/common/dataservice/dto/getInventoryRecordListForTransactionRequestDTO.model";

@Injectable({
    providedIn: 'root'
})
export class TcmTransactionOutService {
    constructor(private angularDataService: AngularDataService, private dataService: DataService){}

    getAllocationStatusList(params: TCMAllocationStatusListRequestDTO) {
        return this.angularDataService.getAllocationStatusList(params).pipe(
            map(response => response.body)
        );
    }

    getInventoryRecordForTransactionOut(params: GetInventoryRecordListForTransactionRequestDTO) {
        return this.angularDataService.getInventoryRecordForTransactionOut(params).pipe(
            map(response => response.body)
        );
    }

    saveTcmTransactionOutRecord(params: GetInventoryRecordForTransactionOutResponseDTO) {
        return this.angularDataService.saveTcmTransactionOutRecord(params).pipe(
            map(response => response.body)
        );
    }

    getPnListByInventoryNumber(params: TcmInventoryBaseReqDTO) {
        return this.angularDataService.getPnListByInventoryNumber(params).pipe(
            map(response => response.body)
        );
    }

    getWorkOrder(params: WorkOrderRequestDTO) {
        return this.angularDataService.getWorkOrder(params).pipe(
            map(response => response.body)
        );
    }

    getTcmFilteredWorkOrderBomList(params: TcmFilteredWorkOrderBomRequestDTO) {
        return this.angularDataService.getTcmFilteredWorkOrderBomList(params).pipe(
            map(response => response.body)
        )
    }

    getAvailableMaterialList(params: TcmFilteredWorkOrderBomRequestDTO) {
        return this.angularDataService.getAvailableMaterialList(params).pipe(
            map(response => response.body)
        )
    }

    getTcmImSetup(params: BaseRequestDTO) {
        return this.angularDataService.getTcmImSetup(params).pipe(
            map(response => response.body)
        )
    }

    getTcmFilteredWorkOrderBomGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang["PART_DESCRIPTION"]
            },
            {
                "alignment":          'center',
                "dataField":          'traceByLotCode',
                "caption":            lang["TRACE_BY_LOT_CODE"],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.traceByLotCode == 'T' || data.traceByLotCode == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceBySn',
                "caption":            lang["TRACE_BY_SN"],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.traceBySn == 'T' || data.traceBySn == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByShelfLife',
                "caption":            lang["TRACE_BY_SHELF_LIFE"],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.traceByShelfLife == 'T' || data.traceByShelfLife == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'requiredQty',
                "caption":   lang["REQUIRED_QTY"]
            },
            {
                "alignment": 'center',
                "dataField": 'designRev',
                "caption":   lang["DESIGN_REV"]
            },
            {
                "alignment": 'center',
                "dataField": 'findNumber',
                "caption":   lang["FIND_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang["STEP_ORDER"]
            }
        ];
        return columns;
    }

    getAvailableMaterialGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'wareHouse',
                "caption":   lang["WAREHOUSE"]
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang["PART_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'stockRoom',
                "caption":   lang["STOCK_ROOM"]
            },
            {
                "alignment": 'center',
                "dataField": 'row',
                "caption":   lang["ROW"]
            },
            {
                "alignment": 'center',
                "dataField": 'rack',
                "caption":   lang["RACK"]
            },
            {
                "alignment": 'center',
                "dataField": 'bin',
                "caption":   lang["BIN"]
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang["PROJECT"]
            },
            {
                "alignment": 'center',
                "dataField": 'task',
                "caption":   lang["TASK"]
            },
            {
                "alignment": 'center',
                "dataField": 'lotNumber',
                "caption":   lang["LOT_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'expiration',
                "dataType":  'datetime',
                "caption":   lang["EXPIRATION"]
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang["SERIAL_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'planningGroup',
                "caption":   lang["PLANNING_GROUP"]
            }
        ];
        return columns;
    }

    getGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'parentWorkOrder',
                "caption":   lang["WORK_ORDER"],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang["CHILD_WORK_ORDER"],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'allocationStatus',
                "caption":   lang["ALLOCATION_STATUS"],
                "visible":   false
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryItemNumber',
                "caption":   lang["INVENTORY_ITEM_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryStatus',
                "caption":   lang["INVENTORY_STATUS"]
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang["LOT_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'container',
                "caption":   lang["CONTAINER"]
            },
            {
                "alignment":    'center',
                "dataField":    'shelfLifeExpirationDate',
                "caption":      lang["SHELF_EXPIRATION_DATE"],
                "allowEditing": false,
                "format":       'MM/dd/yyyy hh:mm',
                "dataType":     'date'
            },
            {
                "alignment":    'center',
                "dataField":    'lifeLimitExpDate',
                "caption":      lang["LIFE_LIMIT_EXPIRATION_DATE"],
                "allowEditing": false,
                "dataType":     'date'
            },
            {
                "alignment": 'center',
                "dataField": 'remainingRoomMinutes',
                "caption":   lang["REMAINING_ROOM_MINUTES"]
            },
            {
                "alignment": 'center',
                "dataField": 'preReleaseNumber',
                "caption":   lang["PRE_RELEASE_NUMBER"]
            },
            {
                "alignment":    'center',
                "dataField":    'shelfLifeWipExpirationDate',
                "dataType":     'datetime',
                "allowEditing": false,
                "caption":      lang["SHELF_LIFE_WIP_EXPIRATION_DATE"]
            },
        ];
        return columns;
    }
}