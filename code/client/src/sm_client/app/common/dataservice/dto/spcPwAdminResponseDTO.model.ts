import { BaseDTO } from '../dto/baseDTO.model';
import { SpcPwadmin } from '../domain/spcPwadmin.model';
export interface SpcPwAdminResponseDTO extends BaseDTO {
    spcPwadmin?: SpcPwadmin;
}