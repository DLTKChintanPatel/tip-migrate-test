import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ChTypeToSource } from '../domain/chTypeToSource.model';
export interface ChTypeToSourceDeleteRequestDTO extends BaseRequestDTO {
    chTypeToSource?: ChTypeToSource;
}