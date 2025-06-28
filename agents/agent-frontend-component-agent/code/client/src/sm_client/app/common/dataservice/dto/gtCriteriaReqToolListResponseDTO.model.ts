import { BaseDTO } from '../dto/baseDTO.model';
import { GtCritRequiredTools } from '../domain/gtCritRequiredTools.model';
export interface GtCriteriaReqToolListResponseDTO extends BaseDTO {
    gtCritRequiredTools?: GtCritRequiredTools[];
}