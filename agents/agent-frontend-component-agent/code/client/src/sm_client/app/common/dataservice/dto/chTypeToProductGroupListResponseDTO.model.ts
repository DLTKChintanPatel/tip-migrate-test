import { BaseDTO } from '../dto/baseDTO.model';
import { ChTypeToProductGroupDTO } from '../dto/chTypeToProductGroupDTO.model';
export interface ChTypeToProductGroupListResponseDTO extends BaseDTO {
    chTypeToProductGroupList?: ChTypeToProductGroupDTO[];
}