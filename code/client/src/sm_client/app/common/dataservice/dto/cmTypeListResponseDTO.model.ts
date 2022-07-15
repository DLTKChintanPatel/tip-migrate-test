import { BaseDTO } from '../dto/baseDTO.model';
import { CmType } from '../domain/cmType.model';
export interface CmTypeListResponseDTO extends BaseDTO {
    cmTypeList?: CmType[];
}