import { BaseDTO } from '../dto/baseDTO.model';
import { SFEToolUsageDTO } from '../dto/sFEToolUsageDTO.model';
export interface SFEToolUsageSaveResponseDTO extends BaseDTO {
    sfeToolUsageDTO?: SFEToolUsageDTO;
}