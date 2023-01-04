import { GModelToLoginidRel } from "../domain/gModelToLoginidRel.model";
import { BaseDTO } from "./baseDTO.model";

export interface MassUpdateEndUsePartModelLoginIdRelResponseDTO extends BaseDTO {
    realationsToBeSaved?: GModelToLoginidRel[];
    numberOfRecordsToBeAffected?: number;
    success?: boolean;    
}