import { TmPersonnelClass } from '../domain/tmPersonnelClass.model';
import { BaseDTO } from "./baseDTO.model";

export interface PersonnelClassUpdateResponseDTO extends BaseDTO {
    personnelClassRecord?: TmPersonnelClass;
}