import { BaseDTO } from '../dto/baseDTO.model';
import { CmType } from '../domain/cmType.model';
export interface CmTypeSaveOrUpdateResponseDTO extends BaseDTO {
    cmType?: CmType;
}