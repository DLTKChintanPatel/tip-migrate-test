import { BaseDTO } from '../dto/baseDTO.model';
import { SrQICRanksPreviewDTO } from '../dto/srQICRanksPreviewDTO.model';
export interface SrQICRanksPreviewResponseDTO extends BaseDTO {
    srQICRanksList?: SrQICRanksPreviewDTO[];
    newPreview?: boolean;
}