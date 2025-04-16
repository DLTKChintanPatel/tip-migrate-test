import { BaseDTO } from '../dto/baseDTO.model';
import { IpCriteria } from '../domain/ipCriteria.model';
export interface SaveMultipleIpSpecCritRequestDTO extends BaseDTO {
    ipCritList?: IpCriteria[];
    businessUnit?: string;
    userAcceptedWarnings?: string[];
}