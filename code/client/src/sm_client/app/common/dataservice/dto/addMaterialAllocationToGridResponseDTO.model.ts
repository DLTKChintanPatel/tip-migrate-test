import { BaseDTO } from '../dto/baseDTO.model';
import { MaterialAllocationDTO } from '../dto/materialAllocationDTO.model';
import { SnBomLower } from '../domain/snBomLower.model';
export interface AddMaterialAllocationToGridResponseDTO extends BaseDTO {
    materialAllocation?: MaterialAllocationDTO;
    snBomLower?: SnBomLower;
}