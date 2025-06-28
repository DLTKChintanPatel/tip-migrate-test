import { BaseDTO } from '../dto/baseDTO.model';
import { ChTypeCaTypeDTO } from '../dto/chTypeCaTypeDTO.model';
export interface ChTypeToCaTypeListResponseDTO extends BaseDTO {
    caTypeRelList?: ChTypeCaTypeDTO[];
}