import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { SnEventSegmentRel } from '../domain/snEventSegmentRel.model';
export interface SaveUpdateEventSegmentRelRequestDTO extends BaseRequestDTO {
    eventType?: string;
    eventSegmentRelList?: SnEventSegmentRel[];
}