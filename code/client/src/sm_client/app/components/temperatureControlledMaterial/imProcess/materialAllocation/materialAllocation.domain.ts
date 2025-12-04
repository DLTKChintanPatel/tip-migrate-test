import { Injectable } from "@angular/core";
import { ActiveWorkOrderResponseDTO } from "src/sm_client/app/common/dataservice/dto/activeWorkOrderResponseDTO.model";
import { AddMaterialAllocationToGridResponseDTO } from "src/sm_client/app/common/dataservice/dto/addMaterialAllocationToGridResponseDTO.model";
import { GetMaterialAllocationListResponseDTO } from "src/sm_client/app/common/dataservice/dto/getMaterialAllocationListResponseDTO.model";
import { MaterialAllocationDTO } from "src/sm_client/app/common/dataservice/dto/materialAllocationDTO.model";
import { MaterialAllocationWorkOrderDTO } from "src/sm_client/app/common/dataservice/dto/materialAllocationWorkOrderDTO.model";
import { SnBomLower } from "src/sm_client/app/common/dataservice/domain/snBomLower.model";
import {ImMaterialAllocation} from "src/sm_client/app/common/dataservice/domain/imMaterialAllocation.model";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export interface ExtdMaterialAllocationWorkOrderDTO extends MaterialAllocationWorkOrderDTO {
    totalWoQtyRequired?: number;
    workingQty?: number;
    lowerGridData?: any;
}

export interface ExtdActiveWorkOrderResponseDTO extends Omit<ActiveWorkOrderResponseDTO, "workOrder">{
    "workOrder"?: ExtdMaterialAllocationWorkOrderDTO;
};

export interface ExtdGetMaterialAllocationListResponseDTO extends GetMaterialAllocationListResponseDTO {
    materialAllocation?: any;
}

export interface ExtImMaterialAllocation extends ImMaterialAllocation {
    isNew?: boolean;
    totalQtyToAllocate?: number;

}

export interface ExtdMaterialAllocationDTO extends MaterialAllocationDTO {
    key?: number;
    transactionQuantity?: number;
    totalQtyToAllocate?: number;
    totalWoQtyRequired?: number;
    snBomLower?: SnBomLower;
    isNew?: boolean;
}

export interface ExtdAddMaterialAllocationToGridResponseDTO extends Omit<AddMaterialAllocationToGridResponseDTO, "materialAllocation">{
    "materialAllocation"?: ExtdMaterialAllocationDTO;
};

@Injectable({
    providedIn: 'root'
})
export class MaterialAllocationDomain implements DomainInterface {
    metarialAllocationEdited: boolean;
    upperGridData: ExtdMaterialAllocationWorkOrderDTO[] = [];
    lowerGridData: ExtdMaterialAllocationDTO[] = [];
    currentUpperSelectedRecord: ExtdMaterialAllocationWorkOrderDTO = {};
    currentLowerSelectedRecord: ExtdMaterialAllocationDTO = {};
    unassignedMap: any;
    assignedMap: any;
    scrappedMap: any;
    allocCount: number;
    isScreenReadOnly: boolean;
    canSubmit: boolean;
    totalQtyToAllocate: number;
    userData: any;
    constructor() {
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }

    clear() {
        this.metarialAllocationEdited = false;
        this.upperGridData = [];
        this.lowerGridData = [];
        this.currentUpperSelectedRecord = {};
        this.currentLowerSelectedRecord = {};
        this.currentLowerSelectedRecord.snBomLower = {};
        this.unassignedMap = {};
        this.assignedMap = {};
        this.scrappedMap = {};
        this.allocCount = 0;
        this.isScreenReadOnly = false;
        this.canSubmit = false;
    }
}

