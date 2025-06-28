import { TmPersonnelType } from "../domain/tmPersonnelType.model";
import { BaseDTO } from "./baseDTO.model";

export interface PersonnelTypeUpdateResponseDTO extends BaseDTO {
    personnelType?: TmPersonnelType;
}