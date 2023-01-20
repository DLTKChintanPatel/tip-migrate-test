import { BaseDTO } from '../dto/baseDTO.model';
import { ApqPwadmin } from '../domain/apqPwadmin.model';
export interface ApqPwAdminResponseDTO extends BaseDTO {
    apqPwadmin?: ApqPwadmin;
}