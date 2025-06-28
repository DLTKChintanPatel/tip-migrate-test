import { BaseDTO } from '../dto/baseDTO.model';
import { DmPwadmin } from '../domain/dmPwadmin.model';
export interface dmPwAdminResponseDTO extends BaseDTO {
    dmPwadmin?: DmPwadmin;
}