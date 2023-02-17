import { BaseDTO } from '../dto/baseDTO.model';
import { RskTypeCaTypeRel } from '../domain/rskTypeCaTypeRel.model';
export interface RskCaTypeRelListResponseDTO extends BaseDTO {
    rskTypeCaTypeRelList?: RskTypeCaTypeRel[];
}