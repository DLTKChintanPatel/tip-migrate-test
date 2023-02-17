import { BaseDTO } from '../dto/baseDTO.model';
import { AcPwadmin } from '../domain/acPwadmin.model';
export interface AcPwadminResponseDTO extends BaseDTO {
    acPwadmin?: AcPwadmin;
}