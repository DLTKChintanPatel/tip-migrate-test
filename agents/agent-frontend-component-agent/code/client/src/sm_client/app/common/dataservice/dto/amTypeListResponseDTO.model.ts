import { BaseDTO } from '../dto/baseDTO.model';
import { AmType } from '../domain/amType.model';
export interface AmTypeListResponseDTO extends BaseDTO {
    amTypes?: AmType[];
}