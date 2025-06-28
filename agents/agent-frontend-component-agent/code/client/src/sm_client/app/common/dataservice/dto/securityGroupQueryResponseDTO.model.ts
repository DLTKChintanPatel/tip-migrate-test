import { BaseDTO } from '../dto/baseDTO.model';
import { AcSecurityGroupDTO } from '../dto/acSecurityGroupDTO.model';
export interface SecurityGroupQueryResponseDTO extends BaseDTO {
    securityGroupList?: AcSecurityGroupDTO[];
}