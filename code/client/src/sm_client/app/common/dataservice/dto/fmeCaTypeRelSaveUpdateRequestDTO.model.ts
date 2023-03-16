import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { FmeTypeCaTypeRel } from '../domain/fmeTypeCaTypeRel.model';
export interface FmeCaTypeRelSaveUpdateRequestDTO extends BaseRequestDTO {
    type?: string;
    fmeTypeCaTypeRelRecord?: FmeTypeCaTypeRel;
    caType?: string;
}