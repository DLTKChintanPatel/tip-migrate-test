import { BaseDTO } from '../dto/baseDTO.model';
import { NcPwadmin } from '../domain/ncPwadmin.model';
export interface ncPwAdminResponseDTO extends BaseDTO {
    ncPwAdmin?: NcPwadmin;
}