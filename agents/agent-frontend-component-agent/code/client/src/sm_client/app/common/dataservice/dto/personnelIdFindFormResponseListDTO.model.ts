
import { BaseDTO } from "./baseDTO.model";
import { PersonnelIdResponseDTO } from "./personnelIdResponseDTO.model";

export interface PersonnelIdFindFormResponseListDTO extends BaseDTO {
    personnelIdList?: PersonnelIdResponseDTO[];
}