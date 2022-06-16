import { BaseDTO } from "./baseDTO.model";
import { FindFormChangeManagementResponseDTO } from "./findFormChangeManagementResponseDTO.model";

export interface FindFormChangeManagementListResponseDTO extends BaseDTO {
    changeManagementList?: (FindFormChangeManagementResponseDTO)[];
}