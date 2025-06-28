import { BaseDTO } from '../dto/baseDTO.model';
import { RiCriteria } from '../domain/riCriteria.model';
export interface RiGetDefaultCritResponseDTO extends BaseDTO {
    criteria?: RiCriteria;
}