import { BaseDTO } from '../dto/baseDTO.model';
import { ChType } from '../domain/chType.model';
export interface ChTypeSaveUpdateResponseDTO extends BaseDTO {
    chType?: ChType;
}