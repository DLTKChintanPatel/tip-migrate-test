import { BaseDTO } from '../dto/baseDTO.model';
import { IpCriteria } from '../domain/ipCriteria.model';
import { IpCriteriaHist } from '../domain/ipCriteriaHist.model';
export interface GetIpCriteriaHistAuditTrailResponseDTO extends BaseDTO {
    ipCriteriaList?: IpCriteria[];
    ipCriteriaHistList?: IpCriteriaHist[];
}