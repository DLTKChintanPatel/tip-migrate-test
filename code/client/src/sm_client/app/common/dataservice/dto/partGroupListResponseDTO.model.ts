import { BaseDTO } from "./baseDTO.model";
import { PartGroupDTO } from "./partGroupDTO.model";

export interface PartGroupListResponseDTO extends BaseDTO {
    partGroupList?: (PartGroupDTO) [];
    message?: string;
    messageType?: string;
}