import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { SnUpperLevel } from '../domain/snUpperLevel.model';
export interface TcMassCompleteRequestDTO extends BaseRequestDTO {
    upperLevelListToComplete?: SnUpperLevel[];
    customElementIds?: number[];
    snSetupSn?: number;
}