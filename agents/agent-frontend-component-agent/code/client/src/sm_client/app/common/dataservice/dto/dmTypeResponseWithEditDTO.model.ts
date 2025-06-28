import { BaseDTO } from './baseDTO.model';
import { DmType } from '../domain/dmType.model';
export interface DmTypeResponseDTO extends BaseDTO {
    dmType?: DmType;
    dmTypesToEdit?: string[];
}