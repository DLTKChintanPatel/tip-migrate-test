import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { RiCriteria } from '../domain/riCriteria.model';
export interface RiUpdateDefaultCritRequestDTO extends BaseRequestDTO {
    critRecord?: RiCriteria;
    parentBu?: string;
}