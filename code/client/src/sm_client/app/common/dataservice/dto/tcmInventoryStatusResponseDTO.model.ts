import {BaseDTO} from "./baseDTO.model";
import {TCMInventoryStatus} from "../domain/tcmInventoryStatus.model";

export interface TCMInventoryStatusResponseDTO extends BaseDTO {
    tcmInventoryStatus?: TCMInventoryStatus;
}