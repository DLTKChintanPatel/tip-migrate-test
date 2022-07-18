import {BaseDTO} from "./baseDTO.model";
import {TCMInventoryStatus} from "../domain/tcmInventoryStatus.model";

export interface TCMInventoryStatusListResponseDTO extends BaseDTO {
    tcmInventoryStatusList?: TCMInventoryStatus[];
}