import { BaseDTO } from '../dto/baseDTO.model';
import { FmePwadmin } from '../domain/fmePwadmin.model';
export interface FmePwAdminResponseDTO extends BaseDTO {
    fmePwadmin?: FmePwadmin;
}