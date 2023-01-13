import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetAQLListRequestDTO extends BaseRequestDTO {
    planCode?: string;
}