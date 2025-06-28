import { BaseDTO } from '../dto/baseDTO.model';
import { MaterialAllocationDTO } from '../dto/materialAllocationDTO.model';
export interface GetMaterialAllocationListResponseDTO extends BaseDTO {
    materialAllocationList?: MaterialAllocationDTO[];
}