import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ImMaterialAllocation } from '../domain/imMaterialAllocation.model';
import { MaterialExpirSupOverride } from '../domain/materialExpirSupOverride.model';
export interface SaveMaterialAllocationRequestDTO extends BaseRequestDTO {
    materialAllocationList?: ImMaterialAllocation[];
    materialExpirSupOverrides?: MaterialExpirSupOverride[];
    workingQty?: number;
    continueClicked?: boolean;
    partNumber?: string;
    serialNumbers?: string[];
    matlAllocProjectValidate?: string;
    reasonCode?: string;
}