import { TmPersonnelClass } from "../domain/tmPersonnelClass.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface PersonnelClassUpdateRequestDTO extends BaseRequestDTO {
    personnelClassRecord?: TmPersonnelClass;
    isNew?: boolean;
    reactivating?: boolean;
}