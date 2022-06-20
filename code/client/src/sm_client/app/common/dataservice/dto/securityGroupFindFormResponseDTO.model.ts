import { BaseDTO } from "./baseDTO.model";
import { AcSecurityGroupDTO } from "../domain/AcSecurityGroupDTO.model";


export interface SecurityGroupFindFormResponseDTO extends BaseDTO {
    securityGroupList?: AcSecurityGroupDTO[];
}