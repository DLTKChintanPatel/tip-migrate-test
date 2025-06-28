import { BaseDTO } from '../dto/baseDTO.model';
import { SnUpperLevelDTO } from '../dto/snUpperLevelDTO.model';
export interface DeviceApprovalResponseDTO extends BaseDTO {
    deviceHistoryExists?: boolean;
    deviceApproved?: boolean;
    isConfigComplete?: boolean;
    canApprove?: boolean;
    snUpperLevel?: SnUpperLevelDTO;
    results?: string[];
}