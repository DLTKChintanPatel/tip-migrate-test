import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GtProcessRequestDTO extends BaseRequestDTO {
    gtsn?: number;
}