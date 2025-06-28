import { BaseDTO } from '../dto/baseDTO.model';
import { AmType } from '../domain/amType.model';
export interface AmTypeUpdateSaveResponseDTO extends BaseDTO {
    amType?: AmType;
}