import { BaseDTO } from '../dto/baseDTO.model';
import { ImMaterialAllocation } from '../domain/imMaterialAllocation.model';
export interface MatAllocCureValidationForWoResponseDTO extends BaseDTO {
    validationSuccess?: boolean;
    notCuredMatAllocs?: ImMaterialAllocation[];
}