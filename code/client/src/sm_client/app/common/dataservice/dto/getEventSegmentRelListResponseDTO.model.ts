import { BaseDTO } from '../dto/baseDTO.model';
import { EventSegmentRelDTO } from '../dto/eventSegmentRelDTO.model';
export interface GetEventSegmentRelListResponseDTO extends BaseDTO {
    eventSegmentRelList?: EventSegmentRelDTO[];
}