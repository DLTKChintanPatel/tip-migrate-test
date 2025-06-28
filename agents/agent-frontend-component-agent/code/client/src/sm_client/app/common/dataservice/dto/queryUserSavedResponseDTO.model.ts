import { BaseDTO } from '../dto/baseDTO.model';
import { QSavedQueryDTO } from '../dto/qSavedQueryDTO.model';
import { LoginIdSecurityGroupDTO } from '../dto/loginIdSecurityGroupDTO.model';
export interface QueryUserSavedResponseDTO extends BaseDTO {
    queries?: QSavedQueryDTO[];
    securityGroupList?: LoginIdSecurityGroupDTO[];
}