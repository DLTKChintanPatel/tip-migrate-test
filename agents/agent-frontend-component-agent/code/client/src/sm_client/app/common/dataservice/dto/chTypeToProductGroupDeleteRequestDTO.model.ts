import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ChTypeToProductGroup } from '../domain/chTypeToProductGroup.model';
export interface ChTypeToProductGroupDeleteRequestDTO extends BaseRequestDTO {
    chTypeToProductGroup?: ChTypeToProductGroup;
}