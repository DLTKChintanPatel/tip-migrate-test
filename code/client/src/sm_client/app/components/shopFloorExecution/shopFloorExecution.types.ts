import { GRID_CONTAINERS_GENERIC_NAMES } from "../common/enums-angular"
import { TipGridConfig } from "../tipBasicComponents/grid/grid.types"
import { QueryRequestDTO } from '../../common/dataservice/dto/queryRequestDTO.model';
import { WorkOrderOperationsResponseDTO } from "../../common/dataservice/dto/workOrderOperationsResponseDTO.model";
import { SFETraceableItemDTO } from "../../common/dataservice/dto/sFETraceableItemDTO.model";
import { SfeWorkOrderDTO } from "../../common/dataservice/dto/sfeWorkOrderDTO.model";

export type SfeListInfo<T> = {
    "queryType"?: string,
    "query"?: string,
    "recordIndex"?: number
    "gridController"?: string,
    "gridConfig"?: TipGridConfig<T>,    
    "gridData"?: T[],   
    "gridContainer"?: string,
    "gridResults"?: T[],    
    "selectedListRow"?: T,
    "genericName"?: GRID_CONTAINERS_GENERIC_NAMES,
    "showRouteOperations"?: boolean,
    "lastQuery"?: QueryRequestDTO
}

export type ListQueryType = {
    "loadFunction": Function,
    "refreshFunction": Function
}

export interface ShopFloorWorkOrderStep extends WorkOrderOperationsResponseDTO {
    
}

export interface ShopFloorOperationInfo {
    "woOperationStepRecord"?: ShopFloorWorkOrderStep;
    "isOperationReadOnly"?: boolean;
}

export type ShopFloorWorkOrderItem = SfeWorkOrderDTO & SFETraceableItemDTO & {

}

export type groupManagementCompletionStatus = {
    stepSn: number,
    status: string,
    warningMsg: string,
    failureMsg: string,
    sfeWorkOrderGroupsPk: number,
}