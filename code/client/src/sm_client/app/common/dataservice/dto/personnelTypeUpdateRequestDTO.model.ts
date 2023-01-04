import { BaseRequestDTO } from "./baseRequestDTO.model";
import { TmPersonnelType } from "../domain/tmPersonnelType.model";



export interface PersonnelTypeUpdateRequestDTO extends BaseRequestDTO {
    personnelType?: TmPersonnelType;
    isNew?: boolean;
    reactivating?: boolean;
}