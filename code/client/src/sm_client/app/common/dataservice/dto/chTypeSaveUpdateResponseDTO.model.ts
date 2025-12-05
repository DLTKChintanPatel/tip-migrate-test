import { BaseDTO } from '../dto/baseDTO.model';
import { ChType } from '../domain/ChType.model';
export interface ChTypeSaveUpdateResponseDTO extends BaseDTO {
    chType?: ChType;
}