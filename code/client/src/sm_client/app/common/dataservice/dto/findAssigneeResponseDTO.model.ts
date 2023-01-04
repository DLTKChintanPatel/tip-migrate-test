
import { AssigneeRecordDataDTO } from "./assigneeRecordDataDTO.model";
import { BaseDTO } from "./baseDTO.model";

export interface FindAssigneeResponseDTO extends BaseDTO {
    assigneeRecordList?: AssigneeRecordDataDTO[];
}