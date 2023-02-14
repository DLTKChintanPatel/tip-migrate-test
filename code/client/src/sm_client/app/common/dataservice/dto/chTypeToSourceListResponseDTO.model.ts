import { BaseDTO } from '../dto/baseDTO.model';
import { ChTypeToSourceDTO } from '../dto/chTypeToSourceDTO.model';
export interface ChTypeToSourceListResponseDTO extends BaseDTO {
    chTypeToSourceList?: ChTypeToSourceDTO[];
}