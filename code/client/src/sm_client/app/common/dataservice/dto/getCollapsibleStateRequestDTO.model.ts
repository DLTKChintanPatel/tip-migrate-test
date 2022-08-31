import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetCollapsibleStateRequestDTO extends BaseRequestDTO {
    loginId?: string;
    moduleId?: string;
    genericName?: string;
    configName?: string;
}