import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CmTypeCaTypeRel } from '../domain/cmTypeCaTypeRel.model';
export interface CmTypeCaTypeRelUpdateSaveRequestDTO extends BaseRequestDTO {
    cmTypeCaTypeRelRecord?: CmTypeCaTypeRel;
}