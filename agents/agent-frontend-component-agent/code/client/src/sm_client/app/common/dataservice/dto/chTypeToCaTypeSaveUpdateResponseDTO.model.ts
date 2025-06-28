import { BaseDTO } from '../dto/baseDTO.model';
import { ChTypeCaTypeRel } from '../domain/chTypeCaTypeRel.model';
import { ChTypeCaTypeDTO } from '../dto/chTypeCaTypeDTO.model';
export interface ChTypeToCaTypeSaveUpdateResponseDTO extends BaseDTO {
    chTypeCaTypeRel?: ChTypeCaTypeRel;
    chTypeCaTypeRelWithDesc?: ChTypeCaTypeDTO;
}