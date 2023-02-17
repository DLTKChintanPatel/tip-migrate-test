import { BaseDTO } from '../dto/baseDTO.model';
import { FmeType } from '../domain/fmeType.model';
export interface FmeTypeResponseDTO extends BaseDTO {
    fmeTypeList?: FmeType[];
}