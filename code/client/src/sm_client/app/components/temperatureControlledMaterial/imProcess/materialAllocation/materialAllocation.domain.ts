import { Injectable } from "@angular/core";
import { ActiveWorkOrderResponseDTO } from "src/sm_client/app/common/dataservice/dto/activeWorkOrderResponseDTO.model";
import { GetMaterialAllocationListResponseDTO } from "src/sm_client/app/common/dataservice/dto/getMaterialAllocationListResponseDTO.model";
import { MaterialAllocationDTO } from "src/sm_client/app/common/dataservice/dto/materialAllocationDTO.model";
import { MaterialAllocationWorkOrderDTO } from "src/sm_client/app/common/dataservice/dto/materialAllocationWorkOrderDTO.model";


export interface ExtdMaterialAllocationWorkOrderDTO extends MaterialAllocationWorkOrderDTO {
    workingQty?: number;
    lowerGridData?: any[];
}

export interface ExtdActiveWorkOrderResponseDTO extends Omit<ActiveWorkOrderResponseDTO, "workOrder">{
    "workOrder"?: ExtdMaterialAllocationWorkOrderDTO;
};

export interface ExtdGetMaterialAllocationListResponseDTO extends GetMaterialAllocationListResponseDTO {
    materialAllocation?: any;
}

@Injectable({
    providedIn: 'root'
})
export class MaterialAllocationDomain implements DomainInterface {
    metarialAllocationEdited: boolean;
    upperGridData: ExtdMaterialAllocationWorkOrderDTO[];
    lowerGridData: MaterialAllocationDTO[];
    currentUpperSelectedRecord: any;
    currentLowerSelectedRecord: any;
    unassignedMap: any;
    assignedMap: any;
    scrappedMap: any;
    allocCount: number;
    isScreenReadOnly: boolean;
    canSubmit: boolean;
    totalQtyToAllocate: number;
    constructor() {
        this.clear();
    }
    onBusinessUnitUpdated(userData: any) {
        throw new Error("Method not implemented.");
    }
    shouldClear(userData: any): boolean {
        throw new Error("Method not implemented.");
    }

    clear() {
        this.metarialAllocationEdited = false;
        this.upperGridData = [];
        this.lowerGridData = [];
        this.currentUpperSelectedRecord = {};
        this.currentLowerSelectedRecord = {};
        this.unassignedMap = {};
        this.assignedMap = {};
        this.scrappedMap = {};
        this.allocCount = 0;
        this.isScreenReadOnly = false;
        this.canSubmit = false;
    }
}

