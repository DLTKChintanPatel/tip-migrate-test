import { BaseDTO } from '../dto/baseDTO.model';
import { CaPwadmin } from '../domain/caPwadmin.model';
export interface caPwAdminResponseDTO extends BaseDTO {
    caPwadmin?: CaPwadmin;
}