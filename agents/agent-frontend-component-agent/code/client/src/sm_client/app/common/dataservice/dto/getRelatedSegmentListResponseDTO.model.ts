import { BaseDTO } from '../dto/baseDTO.model';
import { ItemMasterRelSegmentDTO } from '../dto/itemMasterRelSegmentDTO.model';
export interface GetRelatedSegmentListResponseDTO extends BaseDTO {
    relatedSegmentList?: ItemMasterRelSegmentDTO[];
}