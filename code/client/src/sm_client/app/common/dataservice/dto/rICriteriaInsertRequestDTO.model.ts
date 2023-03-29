import { RequestDTO } from '../dto/requestDTO.model';
import { RiCommCrit } from '../domain/riCommCrit.model';
import { RiCriteria } from '../domain/riCriteria.model';
export interface RICriteriaInsertRequestDTO extends RequestDTO {
    businessUnit?: string;
    risn?: number;
    commonCriteria?: RiCommCrit;
    specificCriteria?: RiCriteria;
}