import { BaseDTO } from '../dto/baseDTO.model';
import { SFETraceableItemDTO } from '../dto/sFETraceableItemDTO.model';
export interface SFETraceableItemListResponseDTO extends BaseDTO {
    list?: SFETraceableItemDTO[];
    totalCount?: number;
}