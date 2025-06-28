import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CmPwadmin } from '../domain/cmPwadmin.model';
export interface CmPwAdminRequestDTO extends BaseRequestDTO {
    cmPwadmin?: CmPwadmin;
}