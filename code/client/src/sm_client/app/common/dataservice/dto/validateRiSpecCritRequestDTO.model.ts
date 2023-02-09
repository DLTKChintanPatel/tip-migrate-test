import { BaseDTO } from '../dto/baseDTO.model';
import { RiCriteria } from '../domain/riCriteria.model';
export interface ValidateRiSpecCritRequestDTO extends BaseDTO {
    riCritList?: RiCriteria[];
    businessUnit?: string;
}