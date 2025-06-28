import { BaseDTO } from '../dto/baseDTO.model';
import { SrQicRanks } from '../domain/srQicRanks.model';
export interface SrQICRanksResponseDTO extends BaseDTO {
    srQICRanksList?: SrQicRanks[];
}