import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ChTypeCaTypeRel } from '../domain/chTypeCaTypeRel.model';
export interface ChTypeToCaTypeSaveUpdateRequestDTO extends BaseRequestDTO {
    chTypeCaTypeRel?: ChTypeCaTypeRel;
}