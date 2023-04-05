import { BaseDTO } from '../dto/baseDTO.model';
import { AmPwadmin } from '../domain/amPwadmin.model';
export interface AmPwadminResponseDTO extends BaseDTO {
    amPwadmin?: AmPwadmin;
}