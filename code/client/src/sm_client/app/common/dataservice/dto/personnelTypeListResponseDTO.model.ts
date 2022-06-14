import { TmPersonnelType } from "../domain/tmPersonnelType.model";
import { BaseDTO } from "./baseDTO.model";


export interface PersonnelTypeListResponseDTO extends BaseDTO {
    personnelTypeList?: TmPersonnelType[];
}