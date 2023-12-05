import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface FindFormWorkCenterRequestDTO extends BaseRequestDTO {
    workCenter?: string;
    description?: string;
    locateCode?: string;
}