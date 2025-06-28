import { BaseDTO } from '../dto/baseDTO.model';
import { SnPwadmin } from '../domain/snPwadmin.model';
export interface SnPwAdminResponseDTO extends BaseDTO {
    snPwadmin?: SnPwadmin;
}