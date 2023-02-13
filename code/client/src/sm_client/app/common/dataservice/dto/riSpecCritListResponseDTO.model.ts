import { BaseDTO } from '../dto/baseDTO.model';
import { RiCriteria } from '../domain/riCriteria.model';
export interface RiSpecCritListResponseDTO extends BaseDTO {
    riSpecCritList?: RiCriteria[];
}