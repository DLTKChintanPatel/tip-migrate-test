import {BaseDTO} from "./baseDTO.model";
import {CmChangePriority} from "../domain/cmChangePriority.model";

export interface ChangePriorityUpdateResponseDTO extends BaseDTO {
    changePriorityRecord?: CmChangePriority;
}