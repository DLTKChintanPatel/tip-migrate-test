import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ChTypeToProductGroup } from '../domain/chTypeToProductGroup.model';
export interface ChTypeToProductGroupSaveUpdateRequestDTO extends BaseRequestDTO {
    chTypeToProductGroupList?: ChTypeToProductGroup[];
}