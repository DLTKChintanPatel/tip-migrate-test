import { BaseDTO } from '../dto/baseDTO.model';
import { SrQicRanks } from '../domain/srQicRanks.model';
export interface SrQICRanksSaveResponseDTO extends BaseDTO {
    srQICRanksList?: SrQicRanks[];
}