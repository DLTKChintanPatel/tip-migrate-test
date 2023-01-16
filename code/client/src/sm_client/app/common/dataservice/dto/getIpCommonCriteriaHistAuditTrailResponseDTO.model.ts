import { BaseDTO } from '../dto/baseDTO.model';
import { IpCommCrit } from '../domain/ipCommCrit.model';
import { IpCommCritHist } from '../domain/ipCommCritHist.model';
export interface GetIpCommonCriteriaHistAuditTrailResponseDTO extends BaseDTO {
    ipCommonCriteriaList?: IpCommCrit[];
    ipCommonCriteriaHistList?: IpCommCritHist[];
}