import { BaseDTO } from '../dto/baseDTO.model';
import { FmeTypeCaTypeRel } from '../domain/fmeTypeCaTypeRel.model';
export interface FmeCaTypeRelSaveUpdateResponseDTO extends BaseDTO {
    fmeTypeCaTypeRelRecord?: FmeTypeCaTypeRel;
}