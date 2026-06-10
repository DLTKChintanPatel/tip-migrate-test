import { BaseDTO } from '../dto/baseDTO.model';
import { GUiAssetSpecData } from '../domain/gUiAssetSpecData.model';
export interface ElementSpecificDataDTO extends BaseDTO {
    elementId?: number;
    isRequired?: string;
    isLocked?: string;
    canFlowOver?: string;
    recordAssetGroupsGrid?: GUiAssetSpecData[];
    canPrint?: string;
    segmentLabel?: string;
}