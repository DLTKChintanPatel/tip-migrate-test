import { BaseDTO } from '../dto/baseDTO.model';
import { FmeTypeCaTypeRel } from '../domain/fmeTypeCaTypeRel.model';
export interface FmeCaTypeRelListResponseDTO extends BaseDTO {
    fmeTypeCaTypeRelList?: FmeTypeCaTypeRel[];
}