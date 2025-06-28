import { TmPersonnelClass } from "../domain/tmPersonnelClass.model";
import { BaseDTO } from "./baseDTO.model";

export interface PersonnelClassListResponseDTO extends BaseDTO {
    personnelClassList?: TmPersonnelClass[];
}