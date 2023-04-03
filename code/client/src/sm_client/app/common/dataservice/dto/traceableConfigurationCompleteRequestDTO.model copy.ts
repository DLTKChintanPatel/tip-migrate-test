import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { SnUpperLevel } from '../domain/snUpperLevel.model';
export interface traceableConfigurationCompleteRequestDTO extends BaseRequestDTO {
    snUpperLevel?: SnUpperLevel;
}