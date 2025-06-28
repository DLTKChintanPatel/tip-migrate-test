import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ChTypeToProductSubgroup } from '../domain/chTypeToProductSubgroup.model';
export interface ChTypeToProductSubgroupSaveUpdateRequestDTO extends BaseRequestDTO {
    chTypeToProductSubgroupList?: ChTypeToProductSubgroup[];
}