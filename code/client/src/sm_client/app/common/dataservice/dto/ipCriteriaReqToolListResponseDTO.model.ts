import { BaseDTO } from '../dto/baseDTO.model';
import { IpCritRequiredTools } from '../domain/ipCritRequiredTools.model';
export interface IpCriteriaReqToolListResponseDTO extends BaseDTO {
    ipCritRequiredToolsList?: IpCritRequiredTools[];
}