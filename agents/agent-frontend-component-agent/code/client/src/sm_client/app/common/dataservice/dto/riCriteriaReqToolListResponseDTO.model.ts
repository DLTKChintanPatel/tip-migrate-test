import { BaseDTO } from '../dto/baseDTO.model';
import { RiCritRequiredTools } from '../domain/riCritRequiredTools.model';
export interface RiCriteriaReqToolListResponseDTO extends BaseDTO {
    riCritRequiredToolsList?: RiCritRequiredTools[];
}