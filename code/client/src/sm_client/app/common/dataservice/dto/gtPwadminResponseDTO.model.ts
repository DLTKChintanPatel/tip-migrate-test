import { BaseDTO } from '../dto/baseDTO.model';
import { GtPwadmin } from '../domain/gtPwadmin.model';
export interface GtPwadminResponseDTO extends BaseDTO {
    gtPwadmin?: GtPwadmin;
}