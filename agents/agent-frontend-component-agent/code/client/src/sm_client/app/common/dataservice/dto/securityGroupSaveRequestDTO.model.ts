import { AcSecurityGroupDTO } from '../dto/acSecurityGroupDTO.model';
export interface SecurityGroupSaveRequestDTO {
    securityGroup?: AcSecurityGroupDTO;
    isNewSecurityGroup?: boolean;
    businessUnit?: any;
}