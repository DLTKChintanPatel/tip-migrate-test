import { BaseDTO } from '../dto/baseDTO.model';
import { AcPwadmin } from '../domain/acPwadmin.model';
export interface AccessControlModuleResponseDTO extends BaseDTO {
    acPwadmin?: AcPwadmin;
}