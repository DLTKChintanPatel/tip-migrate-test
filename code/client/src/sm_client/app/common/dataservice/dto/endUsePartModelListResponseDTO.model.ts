import { BaseDTO } from './baseDTO.model';
import { GModelNumber } from '../domain/gModelNumber.model';

export interface EndUsePartModelListResponseDTO extends BaseDTO {
    endUsePartModelList?: (GModelNumber) [];
}