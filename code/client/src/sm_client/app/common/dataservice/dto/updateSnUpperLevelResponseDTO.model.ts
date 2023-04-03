import { BaseDTO } from '../dto/baseDTO.model';
import { SnUpperLevel } from '../domain/snUpperLevel.model';
export interface UpdateSnUpperLevelResponseDTO extends BaseDTO {
    snUpperLevel?: SnUpperLevel;
    upperLevelComments?: string;
}