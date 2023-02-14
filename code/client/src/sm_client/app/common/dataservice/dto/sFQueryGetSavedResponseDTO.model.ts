import { BaseDTO } from '../dto/baseDTO.model';
import { QSavedQueryDTO } from '../dto/qSavedQueryDTO.model';
import { LoginIdSecurityGroupDTO } from '../dto/loginIdSecurityGroupDTO.model';
export interface SFQueryGetSavedResponseDTO extends BaseDTO {
    woList?: QSavedQueryDTO[];
    tiList?: QSavedQueryDTO[];
    securityGroupList?: LoginIdSecurityGroupDTO[];
}