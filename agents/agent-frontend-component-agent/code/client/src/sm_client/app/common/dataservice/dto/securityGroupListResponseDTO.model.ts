import { BaseDTO } from '../dto/baseDTO.model';
import { AcSecurityGroupDTO } from '../dto/acSecurityGroupDTO.model';
export interface SecurityGroupListResponseDTO extends BaseDTO {
    securityGroupList?: AcSecurityGroupDTO[];
}