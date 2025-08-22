import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TCMAllocationStatusListRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcmAllocationStatusListRequestDTO.model";
import { ActiveWorkOrderRequestDTO } from "src/sm_client/app/common/dataservice/dto/activeWorkOrderRequestDTO.model";
import { GetMaterialAllocationListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getMaterialAllocationListRequestDTO.model";
import { AddMaterialAllocationToGridRequestDTO } from "src/sm_client/app/common/dataservice/dto/addMaterialAllocationToGridRequestDTO.model";
import { DeleteMaterialAllocationRequestDTO } from "src/sm_client/app/common/dataservice/dto/deleteMaterialAllocationRequestDTO.model";
import { SaveMaterialAllocationRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveMaterialAllocationRequestDTO.model";
import { TcmInventoryBaseReqDTO } from "src/sm_client/app/common/dataservice/dto/tcmInventoryBaseReqDTO.model";
import { ValidateInventoryForSingleUseItemNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/validateInventoryForSingleUseItemNumberRequestDTO.model";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { SupervisorAuthenticateRequestDTO } from "src/sm_client/app/common/dataservice/dto/supervisorAuthenticateRequestDTO.model";
import { GetGSerialAssignRecordsRequestDTO } from "src/sm_client/app/common/dataservice/dto/getGSerialAssignRecordsRequestDTO.model";
import { TcmInventoryWorkOrderDataDTO } from "src/sm_client/app/common/dataservice/dto/tcmInventoryWorkOrderDataDTO.model";
import { Observable } from "rxjs";
import { ExtdAddMaterialAllocationToGridResponseDTO } from "./materialAllocation.domain";

@Injectable({
    providedIn: 'root'
})
export class MaterialAllocationService {
    constructor(private angularDataService: AngularDataService) {}
    
    getAllocationStatusList(params: TCMAllocationStatusListRequestDTO) {
        return this.angularDataService.getAllocationStatusList(params).pipe(map(response => response.body));
    }

    getUpperGridDataList(params: ActiveWorkOrderRequestDTO) {
        return this.angularDataService.getActiveWorkOrder(params).pipe(map(response => response.body));
    }

    getLowerGridDataList(params: GetMaterialAllocationListRequestDTO) {
        return this.angularDataService.getMaterialAllocationList(params).pipe(map(response => response.body));
    }

    getLowerGridDataListByInvItemNumber(params: AddMaterialAllocationToGridRequestDTO): Observable<ExtdAddMaterialAllocationToGridResponseDTO> {
        return this.angularDataService.getMaterialAllocationListByInvItemNumber(params).pipe(map(response => response.body));
    }

    deleteInventoryList(params: DeleteMaterialAllocationRequestDTO) {
        return this.angularDataService.deleteInventoryList(params).pipe(map(response => response.body));
    }

    saveData(params: SaveMaterialAllocationRequestDTO) {
        return this.angularDataService.saveMaterialAllocations(params).pipe(map(response => response.body));
    }

    getPnListByInventoryNumber(params: TcmInventoryBaseReqDTO) {
        return this.angularDataService.getPnListByInventoryNumber(params).pipe(map(response => response.body));
    }

    validateMatAllocForSingleUseItemNumber(params: ValidateInventoryForSingleUseItemNumberRequestDTO) {
        return this.angularDataService.validateMatAllocForSingleUseItemNumber(params).pipe(map(response => response.body));
    }

    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params).pipe(map(response => response.body));
    }

    getTcmImSetup(params: BaseRequestDTO) {
        return this.angularDataService.getTcmImSetup(params).pipe(map(response => response.body));
    }

    supervisorAuthenticate(params: SupervisorAuthenticateRequestDTO) {
        return this.angularDataService.supervisorAuthenticate(params);
    }

    getGSerialAssignRecords(params: GetGSerialAssignRecordsRequestDTO) {
        return this.angularDataService.getGSerialAssignRecords(params);
    }

    getCurrentDBTime() {
        return this.angularDataService.getCurrentDBTime();
    }

    addMRUEntry(mapName: string, entry: string) {
        return this.angularDataService.addMRUEntry(mapName, entry);
    }

    checkWorkOrderAllocationStatus(params : TcmInventoryWorkOrderDataDTO) {
        return this.angularDataService.checkWorkOrderAllocationStatus(params);
    }

    getUpperGridColumns(lang: Map<string, string>) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang['WORK_ORDER'],
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang['PART_NUMBER'],
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang['DESCRIPTION'],
            },
            {
                "alignment": 'center',
                "dataField": 'orderQty',
                "caption":   lang['ORDER_QUANTITY'],
            },
            {
                "alignment": 'center',
                "dataField": 'workingQty',
                "caption":   lang['WORKING_QUANTITY']
            },
            {
                "alignment": 'center',
                "dataField": 'jobdate',
                "caption":   lang['DATE_RELEASED'],
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'schCompleteDate',
                "caption":   lang['DATE_COMPLETION_SCHEDULED'],
                "dataType":  'date'
            }
        ];
        return columns;
    }

    getLowerGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang['WORK_ORDER']
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryItemNumber',
                "caption":   lang['INVENTORY_ITEM_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryStatus',
                "caption":   lang['INVENTORY_STATUS']
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang['PART_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang['LOT_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'container',
                "caption":   lang['CONTAINER']
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeExpirationDate',
                "dataType":  'date',
                "caption":   lang['SHELF_LIFE_EXPIRATION_DATE']
            },
            {
                "alignment": 'center',
                "dataField": 'lifeLimitExpDate',
                "dataType":  'date',
                "caption":   lang['LIFE_LIMIT_EXPIRATION_DATE']
            },
            {
                "alignment": 'center',
                "dataField": 'remainingRoomMinutes',
                "caption":   lang['REMAINING_MECHANICAL_LIFE_MINUTES']
            },
            {
                "alignment": 'center',
                "dataField": 'roomTemperatureExpirationDate',
                "dataType":  'datetime',
                "caption":   lang['ROOM_TEMP_EXPIRATION']
            },
            {
                "alignment": 'center',
                "dataField": 'preReleaseNumber',
                "caption":   lang['PRE_RELEASE_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'coolerExpirationDate',
                "dataType":  'date',
                "caption":   lang['COOLER_EXPIRATION_DATE']
            },
            {
                "alignment": 'center',
                "dataField": 'remainingCoolerMinutes',
                "caption":   lang['REMAINING_COOLER_MINUTES']
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeWipExpirationDate',
                "dataType":  'datetime',
                "caption":   lang['SHELF_LIFE_WIP_EXPIRATION_DATE']
            },
            {
                "alignment": 'center',
                "dataField": 'transactionQuantity',
                "caption":   lang['TRANSACTION_QUANTITY']
            },
            {
                "alignment":          'center',
                "dataField":          'suppressMatAllocToHost',
                "caption":            lang['SUPPRESS_MATERIAL_ALLOCATION_TO_HOST'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data: { suppressMatAllocToHost: string | boolean; } ) {
                    let cellvalue = ( data.suppressMatAllocToHost == 'T' || data.suppressMatAllocToHost == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'remRoomMinAtCure',
                "caption":   lang['REMAINING_MECHANICAL_LIFE_MINUTES_AT_CURE']
            }
        ];
        return columns;
    }

    getDuplicateInventoryWarningGridConfigColumns(lang: Map<string, string>): TipGridColumn[] {
        return [ {
            "alignment":    "center",
            "dataField":    "workOrder",
            "caption":      lang['WORK_ORDER'],
            "allowEditing": false
        },
        {
            "alignment":    "center",
            "dataField":    "workOrderPartNumber",
            "caption":      lang['WORK_ORDER_PART_NUMBER'],
            "allowEditing": false,
        },
        {
            "alignment":    "center",
            "dataField":    "inventoryItemPartNumber",
            "caption":      lang['INVENTORY_PART_NUMBER'],
            "allowEditing": false,
        }
        ];
    }
}
