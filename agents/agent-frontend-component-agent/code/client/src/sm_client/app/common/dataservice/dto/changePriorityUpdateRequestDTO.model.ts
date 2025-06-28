import {BaseRequestDTO} from "./baseRequestDTO.model";
import {CmChangePriority} from "../domain/cmChangePriority.model";

export interface ChangePriorityUpdateRequestDTO extends BaseRequestDTO {
    changePriorityRecord?: CmChangePriority;
    isNew?: boolean;
    isReactivating?: boolean;
}