import { BaseDTO } from '../dto/baseDTO.model';
import { SrPwadmin } from '../domain/srPwadmin.model';
export interface SrPwAdminResponseDTO extends BaseDTO {
    srPwadmin?: SrPwadmin;
}