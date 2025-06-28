import {BaseDTO} from "./baseDTO.model";
import {TCMInventoryStatus} from "../domain/tcmInventoryStatus.model";

export interface TcmInventoryStatusByStatusTypeResponseDTO extends BaseDTO {
    inventoryStatusList?: TCMInventoryStatus[];
}