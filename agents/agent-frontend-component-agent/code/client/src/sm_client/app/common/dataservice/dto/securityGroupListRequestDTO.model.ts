import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SecurityGroupListRequestDTO extends BaseRequestDTO {
    businessUnit?: string;
}