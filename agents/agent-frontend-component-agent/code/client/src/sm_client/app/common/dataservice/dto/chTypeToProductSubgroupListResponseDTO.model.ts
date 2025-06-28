import { BaseDTO } from '../dto/baseDTO.model';
import { ChTypeToProductSubgroupDTO } from '../dto/chTypeToProductSubgroupDTO.model';
export interface ChTypeToProductSubgroupListResponseDTO extends BaseDTO {
    chTypeToProductSubgroupList?: ChTypeToProductSubgroupDTO[];
}