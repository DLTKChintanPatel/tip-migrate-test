import { BaseDTO } from '../dto/baseDTO.model';
import { RskPwadmin } from '../domain/rskPwadmin.model';
export interface RskPwAdminResponseDTO extends BaseDTO {
    rskPwadmin?: RskPwadmin;
}