import { BaseDTO } from '../dto/baseDTO.model';
import { DmType } from '../domain/dmType.model';
export interface DMTypeResponseDTO extends BaseDTO {
    dmType?: DmType;
}