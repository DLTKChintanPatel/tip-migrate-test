import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetTcBomRecordsRequestDTO extends BaseRequestDTO {
    partNumber?: string;
}