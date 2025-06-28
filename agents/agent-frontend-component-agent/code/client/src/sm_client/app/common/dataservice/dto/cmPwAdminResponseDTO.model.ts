import { BaseDTO } from '../dto/baseDTO.model';
import { CmPwadmin } from '../domain/cmPwadmin.model';
export interface CmPwAdminResponseDTO extends BaseDTO {
    cmPwadmin?: CmPwadmin;
}