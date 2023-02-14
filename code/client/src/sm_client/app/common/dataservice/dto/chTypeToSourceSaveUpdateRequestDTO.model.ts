import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ChTypeToSource } from '../domain/chTypeToSource.model';
export interface ChTypeToSourceSaveUpdateRequestDTO extends BaseRequestDTO {
    chTypeToSourceList?: ChTypeToSource[];
}