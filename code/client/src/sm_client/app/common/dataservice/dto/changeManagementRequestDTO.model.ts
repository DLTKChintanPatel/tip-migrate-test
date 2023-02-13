import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ChangeManagementRequestDTO extends BaseRequestDTO {
    cmsn?: number;
}