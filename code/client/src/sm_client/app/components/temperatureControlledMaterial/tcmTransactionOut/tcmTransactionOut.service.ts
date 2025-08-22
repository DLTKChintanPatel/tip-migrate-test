'use strict';
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { GetInventoryRecordForTransactionOutResponseDTO } from "src/sm_client/app/common/dataservice/dto/getInventoryRecordForTransactionOutResponseDTO.model";
import { TCMAllocationStatusListRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcmAllocationStatusListRequestDTO.model";
import { TcmFilteredWorkOrderBomRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcmFilteredWorkOrderBomRequestDTO.model";
import { TcmInventoryBaseReqDTO } from "src/sm_client/app/common/dataservice/dto/tcmInventoryBaseReqDTO.model";
import { WorkOrderRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GetInventoryRecordListForTransactionRequestDTO } from "src/sm_client/app/common/dataservice/dto/getInventoryRecordListForTransactionRequestDTO.model";

@Injectable({
    providedIn: 'root'
})
export class TcmTransactionOutService {
    constructor(private angularDataService: AngularDataService){}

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
				"id":	'tcmTransactionOutGrid1',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"]
            },
            {
				"id":	'tcmTransactionOutGrid2',
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang["PART_DESCRIPTION"]
            },
            {
				"id":	'tcmTransactionOutGrid3',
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
				"id":	'tcmTransactionOutGrid4',
                "alignment": 'center',
                "dataField": 'wareHouse',
                "caption":   lang["WAREHOUSE"]
            },
            {
				"id":	'tcmTransactionOutGrid5',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"]
            },
            {
				"id":	'tcmTransactionOutGrid6',
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang["PART_DESCRIPTION"]
            },
            {
				"id":	'tcmTransactionOutGrid7',
                "alignment": 'center',
                "dataField": 'stockRoom',
                "caption":   lang["STOCK_ROOM"]
            },
            {
				"id":	'tcmTransactionOutGrid8',
                "alignment": 'center',
                "dataField": 'row',
                "caption":   lang["ROW"]
            },
            {
				"id":	'tcmTransactionOutGrid9',
                "alignment": 'center',
                "dataField": 'rack',
                "caption":   lang["RACK"]
            },
            {
				"id":	'tcmTransactionOutGrid10',
                "alignment": 'center',
                "dataField": 'bin',
                "caption":   lang["BIN"]
            },
            {
				"id":	'tcmTransactionOutGrid11',
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang["PROJECT"]
            },
            {
				"id":	'tcmTransactionOutGrid12',
                "alignment": 'center',
                "dataField": 'task',
                "caption":   lang["TASK"]
            },
            {
				"id":	'tcmTransactionOutGrid13',
                "alignment": 'center',
                "dataField": 'lotNumber',
                "caption":   lang["LOT_CODE"]
            },
            {
				"id":	'tcmTransactionOutGrid14',
                "alignment": 'center',
                "dataField": 'expiration',
                "dataType":  'datetime',
                "caption":   lang["EXPIRATION"]
            },
            {
				"id":	'tcmTransactionOutGrid15',
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang["SERIAL_NUMBER"]
            },
            {
				"id":	'tcmTransactionOutGrid16',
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
				"id":	'tcmTransactionOutGrid17',
                "alignment": 'center',
                "dataField": 'parentWorkOrder',
                "caption":   lang["WORK_ORDER"],
                "visible":   false
            },
            {
				"id":	'tcmTransactionOutGrid18',
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang["CHILD_WORK_ORDER"],
                "visible":   false
            },
            {
				"id":	'tcmTransactionOutGrid19',
                "alignment": 'center',
                "dataField": 'allocationStatus',
                "caption":   lang["ALLOCATION_STATUS"],
                "visible":   false
            },
            {
				"id":	'tcmTransactionOutGrid20',
                "alignment": 'center',
                "dataField": 'inventoryItemNumber',
                "caption":   lang["INVENTORY_ITEM_NUMBER"]
            },
            {
				"id":	'tcmTransactionOutGrid21',
                "alignment": 'center',
                "dataField": 'inventoryStatus',
                "caption":   lang["INVENTORY_STATUS"]
            },
            {
				"id":	'tcmTransactionOutGrid22',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"]
            },
            {
				"id":	'tcmTransactionOutGrid23',
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
				"id":	'tcmTransactionOutGrid24',
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang["LOT_CODE"]
            },
            {
				"id":	'tcmTransactionOutGrid25',
                "alignment": 'center',
                "dataField": 'container',
                "caption":   lang["CONTAINER"]
            },
            {
				"id":	'tcmTransactionOutGrid26',
                "alignment":    'center',
                "dataField":    'shelfLifeExpirationDate',
                "caption":      lang["SHELF_EXPIRATION_DATE"],
                "allowEditing": false,
                "format":       'MM/dd/yyyy hh:mm',
                "dataType":     'date'
            },
            {
				"id":	'tcmTransactionOutGrid27',
                "alignment":    'center',
                "dataField":    'lifeLimitExpDate',
                "caption":      lang["LIFE_LIMIT_EXPIRATION_DATE"],
                "allowEditing": false,
                "dataType":     'date'
            },
            {
				"id":	'tcmTransactionOutGrid28',
                "alignment": 'center',
                "dataField": 'remainingRoomMinutes',
                "caption":   lang["REMAINING_MECHANICAL_LIFE_MINUTES"]
            },
            {
				"id":	'tcmTransactionOutGrid29',
                "alignment": 'center',
                "dataField": 'preReleaseNumber',
                "caption":   lang["PRE_RELEASE_NUMBER"]
            },
            {
				"id":	'tcmTransactionOutGrid30',
                "alignment":    'center',
                "dataField":    'shelfLifeWipExpirationDate',
                "dataType":     'date',
                "allowEditing": false,
                "caption":      lang["SHELF_LIFE_WIP_EXPIRATION_DATE"]
            },
            {
				"id":	        'tcmTransactionOutGrid31',
                "alignment":    'center',
                "dataField":    'initialContainerQty',
                "allowEditing": false,
                "caption":      lang["INITIAL_CONTAINER_QTY"]
            },
            {
				"id":	        'tcmTransactionOutGrid32',
                "alignment":    'center',
                "dataField":    'remainingContainerQty',
                "allowEditing": false,
                "caption":      lang["REMAINING_CONTAINER_QTY"]
            },
            {
				"id":	'tcmTransactionOutGrid31',
                "alignment": 'center',
                "dataField": 'remainingHandlingLifeMinutes',
                "caption":   lang["REMAINING_HANDLING_LIFE_MINUTES"]
            },
        ];
        return columns;
    }
}
