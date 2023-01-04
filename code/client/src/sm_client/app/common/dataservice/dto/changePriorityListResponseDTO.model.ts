import {BaseDTO} from "./baseDTO.model";
import {CmChangePriority} from "../domain/cmChangePriority.model";

export interface ChangePriorityListResponseDTO extends BaseDTO {
    changePriorityRecordList?: CmChangePriority [];
}