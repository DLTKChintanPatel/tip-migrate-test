import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ChTypeToProductSubgroup } from '../domain/chTypeToProductSubgroup.model';
export interface ChTypeToProductSubgroupDeleteRequestDTO extends BaseRequestDTO {
    chTypeToProductSubgroup?: ChTypeToProductSubgroup;
}