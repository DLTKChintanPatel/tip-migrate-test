import { BaseDTO } from '../dto/baseDTO.model';
import { OpCritRequiredTools } from '../domain/opCritRequiredTools.model';
export interface OpCriteriaReqToolListResponseDTO extends BaseDTO {
    opCritRequiredToolList?: OpCritRequiredTools[];
}