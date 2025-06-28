import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { TcmPwadmin } from '../domain/tcmPwadmin.model';
export interface TcmPwAdminResponseDTO extends BaseRequestDTO {
    tcmPwadmin?: TcmPwadmin;
    securityGroup?: string;
    businessUnit?: string;
}