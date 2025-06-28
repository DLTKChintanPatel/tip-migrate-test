import { BaseDTO } from '../dto/baseDTO.model';
import { RiPwadmin } from '../domain/riPwadmin.model';
export interface SiPwAdminResponseDTO extends BaseDTO {
    riPwAdmin?: RiPwadmin;
}