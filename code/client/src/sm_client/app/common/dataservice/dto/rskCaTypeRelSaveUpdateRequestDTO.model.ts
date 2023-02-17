import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { RskTypeCaTypeRel } from '../domain/rskTypeCaTypeRel.model';
export interface RskCaTypeRelSaveUpdateRequestDTO extends BaseRequestDTO {
    type?: string;
    rskTypeCaTypeRelRecord?: RskTypeCaTypeRel;
    caType?: string;
}