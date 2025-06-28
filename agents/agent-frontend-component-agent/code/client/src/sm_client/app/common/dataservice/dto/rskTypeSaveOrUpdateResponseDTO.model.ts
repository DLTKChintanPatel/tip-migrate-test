import { BaseDTO } from '../dto/baseDTO.model';
import { RskType } from '../domain/rskType.model';
export interface RskTypeSaveOrUpdateResponseDTO extends BaseDTO {
    rskType?: RskType;
}