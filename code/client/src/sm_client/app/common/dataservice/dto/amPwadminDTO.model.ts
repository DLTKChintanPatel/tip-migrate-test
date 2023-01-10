import { BaseDTO } from '../dto/baseDTO.model';
import { AmPwadmin } from '../domain/amPwadmin.model';
export interface AmPwadminDTO extends BaseDTO {
    pwadmin?: AmPwadmin;
}