import { BaseDTO } from "./baseDTO.model";
import { AcSecurityGroupDTO } from "../domain/acSecurityGroupDTO.model";


export interface SecurityGroupFindFormResponseDTO extends BaseDTO {
    securityGroupList?: AcSecurityGroupDTO[];
}