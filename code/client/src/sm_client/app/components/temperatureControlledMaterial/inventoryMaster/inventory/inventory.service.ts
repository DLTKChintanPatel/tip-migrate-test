import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { FindFormLocationCodeRequestDTO } from '../../../../common/dataservice/dto/findFormLocationCodeRequestDTO.model';
import { GtAssetToStockRoomDTO } from '../../../../common/dataservice/dto/gtAssetToStockRoomDTO.model';
import { GtToolNumRequestDTO } from '../../../../common/dataservice/dto/gtToolNumRequestDTO.model';
import { ItemMasterRequestDTO } from '../../../../common/dataservice/dto/itemMasterRequestDTO.model';
import { StockRoomValidationRequestDTO } from '../../../../common/dataservice/dto/stockRoomValidationRequestDTO.model';
import { SupplierNameRequestDTO } from '../../../../common/dataservice/dto/supplierNameRequestDTO.model';
import { TCMInventoryPartDataDTO } from '../../../../common/dataservice/dto/tCMInventoryPartDataDTO.model';
import { TCMInventoryPoValidationDTO } from '../../../../common/dataservice/dto/tCMInventoryPoValidationDTO.model';
import { TCMInventorySaveOrUpdateRequestDTO } from '../../../../common/dataservice/dto/tCMInventorySaveOrUpdateRequestDTO.model';
import { TCMInventorySaveOrUpdateResponseDTO } from '../../../../common/dataservice/dto/tCMInventorySaveOrUpdateResponseDTO.model';
import { TCMTransactionUpdateLocationCodeDTO } from '../../../../common/dataservice/dto/tCMTransactionUpdateLocationCodeDTO.model';
import { ToolNumLookUpRequestDTO } from '../../../../common/dataservice/dto/toolNumLookUpRequestDTO.model';
import { WorkOrderRequestDTO } from '../../../../common/dataservice/dto/workOrderRequestDTO.model';

@Injectable({
    providedIn: 'root'
})
export class InventoryService {
    constructor(private angularDataService: AngularDataService) {}

    getAdditionalPartData(params: TCMInventoryPartDataDTO) {
        return this.angularDataService.getAdditionalPartData(params).pipe(
            map(res => res.body)
        );
    }

    validatePoData(params: TCMInventoryPoValidationDTO) {
        return this.angularDataService.validatePoData(params).pipe(
            map(res => res.body)
        );
    }

    toolNumLookUp(params: ToolNumLookUpRequestDTO) {
        return this.angularDataService.toolNumLookUp(params).pipe(
            map(res => res.body)
        );
    }

    
    saveOrUpdateInventory(params: TCMInventorySaveOrUpdateRequestDTO): Observable<TCMInventorySaveOrUpdateResponseDTO> {
        return this.angularDataService.saveOrUpdateInventory(params).pipe(
            map(res => res.body)
        );
    }

    validateStockRoomLocation(params: StockRoomValidationRequestDTO) {
        return this.angularDataService.validateStockRoomLocation(params).pipe(
            map(res => res.body)
        );
    }

    tcmWarningOverdueFreezerOrCoolerCalibrations(params: GtToolNumRequestDTO) {
        return this.angularDataService.tcmWarningOverdueFreezerOrCoolerCalibrations(params).pipe(
            map(res => res.body)
        );
    }

    getAssetToStockRoomLocationRelList(params: GtAssetToStockRoomDTO) {
        return this.angularDataService.getAssetToStockRoomLocationRelList(params).pipe(
            map(res => res.body)
        );
    }

    getWorkOrder(params: WorkOrderRequestDTO) {
        return this.angularDataService.getWorkOrder(params).pipe(
            map(res => res.body)
        );
    }

    getSupplierName(params: SupplierNameRequestDTO) {
        return this.angularDataService.getSupplierName(params).pipe(
            map(res => res.body)
        );
    }

    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params).pipe(
            map(res => res.body)
        );
    }

    getLocationCodeList(params: FindFormLocationCodeRequestDTO) {
        return this.angularDataService.getLocationList(params)
            .pipe(map(response => response));
    }

    validatePO(params: PartNumberRequestDTO) {
        return this.angularDataService.validatePO(params).pipe(map(result => result.body));
    }
}