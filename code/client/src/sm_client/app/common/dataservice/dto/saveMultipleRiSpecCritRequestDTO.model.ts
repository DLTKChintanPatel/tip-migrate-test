import { BaseDTO } from '../dto/baseDTO.model';
import { RiCriteria } from '../domain/riCriteria.model';
export interface SaveMultipleRiSpecCritRequestDTO extends BaseDTO {
    riCritList?: RiCriteria[];
    businessUnit?: string;
}