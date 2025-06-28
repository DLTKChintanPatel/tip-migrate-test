import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ChTypeToSourceListRequestDTO extends BaseRequestDTO {
    chType?: string;
}