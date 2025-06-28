import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ImMaterialAllocation } from '../domain/imMaterialAllocation.model';
export interface SaveMaterialAllocationRequestDTO extends BaseRequestDTO {
    materialAllocationList?: ImMaterialAllocation[];
    workingQty?: number;
    continueClicked?: boolean;
    partNumber?: string;
    serialNumbers?: string[];
    matlAllocProjectValidate?: string;
    reasonCode?: string;
}