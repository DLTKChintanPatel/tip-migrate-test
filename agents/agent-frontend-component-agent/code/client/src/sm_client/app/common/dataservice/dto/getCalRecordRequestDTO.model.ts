import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetCalRecordRequestDTO extends BaseRequestDTO {
    gtsn?: number;
}