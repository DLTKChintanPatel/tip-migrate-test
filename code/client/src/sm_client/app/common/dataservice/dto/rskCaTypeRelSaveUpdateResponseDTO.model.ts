import { BaseDTO } from '../dto/baseDTO.model';
import { RskTypeCaTypeRel } from '../domain/rskTypeCaTypeRel.model';
export interface RskCaTypeRelSaveUpdateResponseDTO extends BaseDTO {
    rskTypeCaTypeRelRecord?: RskTypeCaTypeRel;
}