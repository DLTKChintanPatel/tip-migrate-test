import { BaseDTO } from '../dto/baseDTO.model';
import { RiPwadmin } from '../domain/riPwadmin.model';
export interface RiPwadminResponseDTO extends BaseDTO {
    riPwadmin?: RiPwadmin;
}