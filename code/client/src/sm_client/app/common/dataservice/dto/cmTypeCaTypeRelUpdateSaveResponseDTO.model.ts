import { BaseDTO } from '../dto/baseDTO.model';
import { CmTypeCaTypeRel } from '../domain/cmTypeCaTypeRel.model';
export interface CmTypeCaTypeRelUpdateSaveResponseDTO extends BaseDTO {
    cmTypeCaTypeRelRecord?: CmTypeCaTypeRel;
}