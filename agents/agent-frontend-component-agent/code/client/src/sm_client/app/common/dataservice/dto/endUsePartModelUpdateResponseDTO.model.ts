import { BaseDTO } from './baseDTO.model';
import { GModelNumber } from '../domain/gModelNumber.model';

export interface EndUsePartModelUpdateResponseDTO extends BaseDTO {
    endUsePartModel: GModelNumber;
}