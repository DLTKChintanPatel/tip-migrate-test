import { BaseDTO } from '../dto/baseDTO.model';
import { DmType } from '../domain/dmType.model';
export interface DMTypeRespListResponseDTO extends BaseDTO {
    dmTypeList?: DmType[];
}