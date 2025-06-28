import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SecGrpToLoginIdListRequestDTO extends BaseRequestDTO {
    securityGroup?: string;
}