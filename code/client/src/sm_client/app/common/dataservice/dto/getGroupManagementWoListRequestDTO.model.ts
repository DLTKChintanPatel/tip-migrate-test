import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetGroupManagementWoListRequestDTO extends BaseRequestDTO {
    groupNumber?: string;
    businessUnit?: string;
}