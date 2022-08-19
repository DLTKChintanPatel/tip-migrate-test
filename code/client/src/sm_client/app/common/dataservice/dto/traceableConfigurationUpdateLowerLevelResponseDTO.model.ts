import { BaseDTO } from '../dto/baseDTO.model';
import { SnUpperLevel } from '../domain/snUpperLevel.model';
import { LowerConfigurationDTO } from '../dto/lowerConfigurationDTO.model';
export interface TraceableConfigurationUpdateLowerLevelResponseDTO extends BaseDTO {
    success?: string;
    errorMessage?: string;
    ulRev?: number;
    snUpperLevel?: SnUpperLevel;
    lowerConfigurationList?: LowerConfigurationDTO[];
}