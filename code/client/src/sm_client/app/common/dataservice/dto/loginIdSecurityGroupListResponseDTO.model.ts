import { BaseDTO } from '../dto/baseDTO.model';
import { LoginIdSecurityGroupDTO } from '../dto/loginIdSecurityGroupDTO.model';
export interface LoginIdSecurityGroupListResponseDTO extends BaseDTO {
    securityGroupList?: LoginIdSecurityGroupDTO[];
}