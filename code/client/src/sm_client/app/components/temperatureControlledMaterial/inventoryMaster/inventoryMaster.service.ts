import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { ModuleSetupRequestDTO } from "src/sm_client/app/common/dataservice/dto/moduleSetupRequestDTO.model";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import { RIIdentificationRequestDTO } from "src/sm_client/app/common/dataservice/dto/rIIdentificationRequestDTO.model";
import { TCMInventoryDeleteOrReactivateRequestDTO } from "src/sm_client/app/common/dataservice/dto/tCMInventoryDeleteOrReactivateRequestDTO.model";
import { TCMInventorySaveOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/tCMInventorySaveOrUpdateRequestDTO.model";
import { TCMInventoryFindFormQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcmInventoryFindFormQueryRequestDTO.model";
import { TcmRequalificationRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcmRequalificationRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { TCMInventoryMassUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/tCMInventoryMassUpdateRequestDTO.model";
import { TCMInventoryMassUpdateResponseDTO } from "src/sm_client/app/common/dataservice/dto/tCMInventoryMassUpdateResponseDTO.model";
import { Observable } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class InventoryMasterService {
    constructor(private angularDataService: AngularDataService) {}

    getModuleSetupData(params: ModuleSetupRequestDTO) {
        return this.angularDataService.getModuleSetupDataForTCM(params).pipe(
            map(res => res.body)
        );
    }

    saveOrUpdateInventory(params: TCMInventorySaveOrUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateInventory(params).pipe(
            map(res => res.body)
        );
    }

    getInvAndInInventoryStatuses(params: BaseRequestDTO) {
        return this.angularDataService.getInvAndInInventoryStatuses(params).pipe(
            map(res => res.body)
        );
    }
    
    requalifyInventory(params: TcmRequalificationRequestDTO) {
        return this.angularDataService.requalifyInventory(params).pipe(
            map(res => res.body)
        );
    }
    
    deleteOrReactivateInventory(params: TCMInventoryDeleteOrReactivateRequestDTO) {
        return this.angularDataService.deleteOrReactivateInventory(params).pipe(
            map(res => res.body)
        );
    }
    
    getRIIdent(params: RIIdentificationRequestDTO) {
        return this.angularDataService.getRIIdent(params).pipe(
            map(res => res.body)
        );
    }
    
    getTcmInventoryList(params: QueryRequestDTO) {
        return this.angularDataService.getTcmInventoryList(params).pipe(
            map(res => res.body)
        );
    }
    
    getMaxContainerVal(params: TCMInventoryFindFormQueryRequestDTO) {
        return this.angularDataService.getMaxContainerVal(params).pipe(
            map(res => res.body)
        );
    }

    getTcmImSetup(params: BaseRequestDTO) {
        return this.angularDataService.getTcmImSetup(params).pipe(
            map(res => res.body)
        );
    }

    getMemo(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params).pipe(
            map(res => res.body)
        );
    }

    getCopyGeneratorGridListGridColumns(lang): TipGridColumn[] {
        return [
            {
                "alignment":    'center',
                "dataField":    'recordNumber',
                "allowEditing": false,
                "caption":      lang.NEW_RECORD_COUNT,
                "dataType":     'number',
            },
            {
                "alignment":    'center',
                "dataField":    'initialContainerQty',
                "dataType":     'number',
                "allowEditing": true,
                "caption":      lang.INITIAL_RECORD_QUANTITY
            },
            {
                "alignment":    'center',
                "dataField":    'container',
                "dataType":     'string',
                "allowEditing": true,
                "caption":      lang.CONTAINER,
                "cellTemplate":     "copyRecordGeneratorGridViewTemplate",
                "editCellTemplate": "copyRecordGeneratorGridEditTemplate"
            }
        ];
    }

    //Moved from List for mass update
    massUpdateInventoryList(params: TCMInventoryMassUpdateRequestDTO): Observable<TCMInventoryMassUpdateResponseDTO> {
        return this.angularDataService.massUpdateInventoryList(params).pipe(
            map(res => res.body)
        );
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
            {
                "alignment": 'center',
                "dataField": 'lifeLimitExpDate',
                "dataType":  'date',
                "caption":   lang.NEW_LIFE_LIMIT_EXPIRATION_DATE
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
            },
        ];
    }
}