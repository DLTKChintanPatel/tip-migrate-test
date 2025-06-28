import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface NonconformListByWorkorderRequestDTO extends BaseRequestDTO {
    workOrder?: string;
    ncPartNumber?: string;
    stepOrder?: number;
}