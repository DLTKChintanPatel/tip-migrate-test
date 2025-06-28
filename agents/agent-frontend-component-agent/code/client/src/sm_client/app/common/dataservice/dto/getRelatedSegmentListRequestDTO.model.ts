import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetRelatedSegmentListRequestDTO extends BaseRequestDTO {
    partNumber?: string;
}