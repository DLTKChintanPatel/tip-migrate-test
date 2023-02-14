import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ChTypeToComplaintListRequestDTO extends BaseRequestDTO {
    chType?: string;
}