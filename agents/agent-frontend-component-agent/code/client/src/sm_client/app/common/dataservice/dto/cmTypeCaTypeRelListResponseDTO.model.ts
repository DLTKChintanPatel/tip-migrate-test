import { BaseDTO } from '../dto/baseDTO.model';
import { CmTypeCaTypeRel } from '../domain/cmTypeCaTypeRel.model';
export interface CmTypeCaTypeRelListResponseDTO extends BaseDTO {
    cmTypeCaTypeRelList?: CmTypeCaTypeRel[];
}