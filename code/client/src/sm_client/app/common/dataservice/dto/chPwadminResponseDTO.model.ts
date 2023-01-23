import { BaseDTO } from '../dto/baseDTO.model';
import { ChPwadmin } from '../domain/chPwadmin.model';
export interface ChPwadminResponseDTO extends BaseDTO {
    chPwadmin?: ChPwadmin;
}