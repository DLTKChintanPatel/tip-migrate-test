import { BaseDTO } from '../dto/baseDTO.model';
import { SnUpperLevel } from '../domain/snUpperLevel.model';
export interface SnUpperLevelListRepsonseDTO extends BaseDTO {
    snUpperLevelHistList?: SnUpperLevel[];
}