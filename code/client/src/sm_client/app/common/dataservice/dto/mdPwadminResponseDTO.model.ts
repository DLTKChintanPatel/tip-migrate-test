import { BaseDTO } from '../dto/baseDTO.model';
import { MdPwadmin } from '../domain/mdPwadmin.model';
export interface MdPwadminResponseDTO extends BaseDTO {
    mdPwadmin?: MdPwadmin;
    securityGroup?: string;
    businessUnit?: string;
}