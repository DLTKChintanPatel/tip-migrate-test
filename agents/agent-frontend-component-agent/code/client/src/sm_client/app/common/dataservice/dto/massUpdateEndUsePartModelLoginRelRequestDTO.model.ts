import { GModelToLoginidRel } from "../domain/gModelToLoginidRel.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface MassUpdateEndUsePartModelLoginRelRequestDTO extends BaseRequestDTO {
    relationsToBeSaved?: GModelToLoginidRel[];
    modelNumbers?:  string[];
    loginIdFrm?: string;
    loginIdTo?: string;
    markConfirmed?: boolean;    
}