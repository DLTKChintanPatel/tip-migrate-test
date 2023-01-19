import { BaseDTO } from '../dto/baseDTO.model';
import { IpPwadmin } from '../domain/ipPwadmin.model';
export interface IpPwAdminResponseDTO extends BaseDTO {
    ipPwadmin?: IpPwadmin;
}