import { BaseDTO } from "./baseDTO.model";
import { AcSecurityGroupDTO } from "./acSecurityGroupDTO.model";


export interface SecurityGroupFindFormResponseDTO extends BaseDTO {
    securityGroupList?: AcSecurityGroupDTO[];
}