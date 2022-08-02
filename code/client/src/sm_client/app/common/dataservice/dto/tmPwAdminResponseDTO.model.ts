import { BaseDTO } from '../dto/baseDTO.model';
import { TmPwadmin } from '../domain/tmPwadmin.model';
export interface TmPwAdminResponseDTO extends BaseDTO {
    tmPwadmin?: TmPwadmin;
}