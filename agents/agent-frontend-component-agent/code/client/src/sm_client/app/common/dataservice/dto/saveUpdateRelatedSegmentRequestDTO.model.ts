import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GItemMasterRelSegment } from '../domain/gItemMasterRelSegment.model';
export interface SaveUpdateRelatedSegmentRequestDTO extends BaseRequestDTO {
    partNumber?: string;
    relatedSegmentList?: GItemMasterRelSegment[];
}