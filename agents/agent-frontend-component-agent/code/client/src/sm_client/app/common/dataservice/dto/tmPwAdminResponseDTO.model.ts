import { BaseDTO } from '../dto/baseDTO.model';
import { TmPwadmin } from '../domain/tmPwadmin.model';
export interface TmPwAdminResponseDTO extends BaseDTO {
    tmPwadmin?: TmPwadmin;
    tmPwAdmin?: TmPwadmin;  // There are 2 files with same name in server side code.
}