import { BaseDTO } from '../dto/baseDTO.model';
import { FmeType } from '../domain/fmeType.model';
export interface FmeTypeSaveOrUpdateResponseDTO extends BaseDTO {
    fmeType?: FmeType;
}